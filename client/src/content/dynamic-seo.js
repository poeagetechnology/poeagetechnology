export const productSeo = (p) => ({ crumb: p.name, title: `${p.name} | ${p.category} Product by Poeage Technology`, description: `${p.name}: ${p.summary} Made by Poeage Technology, Erode.`, h1: p.name })
export const articleSeo = (a) => ({ crumb: a.title, title: `${a.title} | Poeage`, description: a.description, h1: a.title })
