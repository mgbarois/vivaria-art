require 'json'
require 'yaml'

Dir.chdir(File.expand_path('..', __dir__))
catalog = JSON.parse(File.read('etsy/catalog.json'))
prices = YAML.safe_load(File.read('etsy/prices.yaml'))
tracked = JSON.parse(File.read('etsy/listings.json'))
ids = catalog.map { |item| item.fetch('id') }
abort 'Duplicate product ID' unless ids.uniq == ids
abort 'Check product IDs in prices.yaml and listings.json' unless prices.keys.sort == ids.sort && (tracked.keys - ids).empty?
queue = []
waiting = []
catalog.each do |item|
  id = item['id']
  abort "Missing content for #{id}" if %w[title description photos].any? { |key| item.fetch(key).empty? }
  item['photos'].each do |photo|
    path = File.realpath(photo.fetch('file'))
    abort "Invalid photo #{path}" unless path.start_with?(Dir.pwd + '/') && File.file?(path) && File.size?(path)
    photo['file'] = path
  end
  next if tracked.key?(id)
  options = prices[id]
  abort "Missing price fields for #{id}" unless options.is_a?(Hash) && !options.empty?
  options.each_value do |v|
    next if v.nil?
    abort "Invalid price for #{id}" unless v.to_s.match?(/\A\d+(\.\d{1,2})?\z/) && v.to_f.positive?
  end
  if options.value?(nil)
    waiting << id
  else
    queue << item.merge('prices' => options, 'action' => 'draft only')
  end
end
warn "#{catalog.size} products, #{catalog.sum { |p| p['photos'].size }} photos checked. #{waiting.size} awaiting prices, #{tracked.size} tracked, #{queue.size} for review."
puts JSON.pretty_generate(queue)
