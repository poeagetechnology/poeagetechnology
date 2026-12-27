import { notFoundSeo } from '../content/seo'
import { useSeo } from '../components/useSeo'
import { Button } from '../components/ui'
export function Component() {
  useSeo(notFoundSeo, '/404/')
  return (
    <div className="wrap section">
      <h1 className="h-page">{notFoundSeo.h1}</h1>
      <p className="lead mt-5 max-w-xl">The address may have changed when we rebuilt the website. Try one of these, or use the menu above.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Button to="/">Go to the homepage</Button><Button to="/products/" variant="line">Browse products</Button><Button to="/contact/" variant="line">Contact us</Button></div>
    </div>
  )
}
