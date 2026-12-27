export class Hanoy {
    constructor(countPillars, countBlocks) {
        this.pillars = this.initPillars(countPillars)
        this.pillars[0] = this.initFirstPillar(countBlocks)
    }

    initPillars(countPillars) {
        let pillars = []
        for (let i = 0; i < countPillars; i++)
            pillars[i] = []
        return pillars
    }

    initFirstPillar(countBlocks) {
        let firstPil = []
        for (let i = 0; i < countBlocks; i++)
            firstPil[i] = i
        return firstPil;
    }

    getPillars() {
        return this.pillars
    }

    canMove (from, to) {
        if (from === to) return false
        const src = this.pillars[from]
        const dst = this.pillars[to]
        if (!src || src.length === 0 || !dst) return false
        const top = src[src.length - 1]
        return dst.length === 0 || top > dst[dst.length - 1]
    }

    move(from, to) {
        let fromPil = this.pillars[from];
        let toPil = this.pillars[to];
        let x = fromPil[fromPil.length - 1];

        if (toPil.length === 0 || x > toPil[toPil.length - 1]) {
            fromPil.pop()
            toPil.push(x)
        }
    }
}