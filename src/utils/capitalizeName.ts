export function capitalizeName(name: string): string {
    if (name.length === 0) {
        return name
    }

    return name[0].toLocaleUpperCase('uk-UA') + name.slice(1)
}
