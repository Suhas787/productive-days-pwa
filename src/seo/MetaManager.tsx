import { useEffect } from 'react'

type Props = {
  title: string
  description: string
  path: string
}

function upsertMeta(nameOrProp: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${nameOrProp}="${key}"]`
  let el = document.head.querySelector(selector) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(nameOrProp, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function upsertJsonLd(id: string, json: unknown) {
  let el = document.head.querySelector(`script[data-jsonld="${id}"]`) as HTMLScriptElement | null
  if (!el) {
    el = document.createElement('script')
    el.type = 'application/ld+json'
    el.setAttribute('data-jsonld', id)
    document.head.appendChild(el)
  }
  el.text = JSON.stringify(json)
}

export function MetaManager({ title, description, path }: Props) {
  useEffect(() => {
    const canonical = new URL(path, window.location.origin).toString()
    document.title = title

    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:url', canonical)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)

    let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = canonical

    upsertJsonLd('productivity-software', {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Productive Days',
      applicationCategory: 'ProductivityApplication',
      operatingSystem: 'Android, iOS, Web',
      description,
      url: canonical,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    })
  }, [title, description, path])

  return null
}

