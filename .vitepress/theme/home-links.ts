export const homeLinks = [
  {title: "Contact", href: "mailto:tom.lauwaerts@vub.be", description: "Get in touch by email.", group: "About"},
  {title: "Essays", href: "/essays/", description: "Writing on technology, research, and ideas.", group: "Content"},
  {title: "Presentations", href: "/presentations/", description: "Talks and slides from conferences and events.", group: "Content"},
  {title: "Papers", href: "/papers/", description: "Research papers and publications.", group: "Content"},
  {title: "Projects", href: "https://github.com/tolauwae", description: "Explore projects and code on GitHub.", group: "About"},
]

const groupOrder = ["Content", "About"]

export const homeLinkGroups = [...new Set(homeLinks.map(link => link.group))]
  .sort((a, b) => {
    const position = (group: string) => {
      const index = groupOrder.indexOf(group)
      return index < 0 ? groupOrder.length : index
    }
    return position(a) - position(b)
  })
  .map(title => ({
    title,
    links: homeLinks.filter(link => link.group === title),
  }))
