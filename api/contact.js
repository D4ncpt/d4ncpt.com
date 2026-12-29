// An intentional click reveals one public contact. No directory or client-side secrets.
module.exports = function contact(req,res) {
  res.setHeader('Cache-Control','private, no-store')
  res.setHeader('X-Robots-Tag','noindex, nofollow')
  res.setHeader('Content-Type','text/plain; charset=utf-8')
  const key = new URL(req.url,'https://localhost').searchParams.get('channel')
  const origin = req.headers.origin
  if (req.method !== 'POST' || req.headers['x-contact-request'] !== '1' ||
      (origin && origin !== 'https://' + req.headers.host) ||
      !['email','instagram','wechat','linkedin','qianyu'].includes(key)) {
    return res.status(404).end()
  }
  const data = JSON.parse(process.env.SITE_CONTACTS || '{}')
  if (!data[key]) return res.status(404).end()
  res.status(200).end(data[key])
}
