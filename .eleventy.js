module.exports = config => {
  config.addPassthroughCopy("src/styles.css")
  config.addFilter("showcase", items => {
    const order = ["shipsmart", "mealsoff", "apiyzer", "ptiforex", "foundcoder", "superscripted", "c4c"]
    return [...items].sort((a,b) => order.indexOf(a.slug) - order.indexOf(b.slug))
  })
  // Some original posts use a second opening tag to close the date.
  config.addTransform("articleDates", html =>
    html.replace(/<sup>([^\n]*?)<sup><\/p>/g, "<sup>$1</sup></p>"))
  config.addCollection("technical", api => api.getFilteredByGlob("src/tech/*.md"))
  config.addFilter("shortDate", value => {
    const [d,m,y] = String(value).split("-")
    return new Date(Date.UTC(+y,+m-1,+d)).toLocaleDateString("en-GB", {
      day:"numeric", month:"short", year:"numeric", timeZone:"UTC"
    })
  })
  return { dir: { input: "src", output: "public" } }
}
