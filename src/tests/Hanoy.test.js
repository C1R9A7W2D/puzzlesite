import {Hanoy} from "../Hanoy.js";

describe("Hanoy logic", () => {
    const countPillars = 3;
    const countBlocks = 3;
    let hanoy;

    function expectArraysEqual(actual, expected) {
        expect(actual.length).toBe(expected.length)
        for (let i = 0; i < actual.length; i++) {
            expect(actual[i]).toBe(expected[i])
        }
    }

    beforeEach(() => {
        hanoy = new Hanoy(countPillars, countBlocks);
    });

    test("test system works", () => {
        expect(true).toBe(true)
    })

    test("test pillars are there", () => {
        let pillars = hanoy.getPillars()
        expect(pillars.length).toBe(countPillars)
    })

    test("test first pillar is there", () => {
        let firstPil = hanoy.getPillars()[0]
        expectArraysEqual(firstPil, [0, 1, 2]);
    })

    test("test lay from first to second", () => {
        hanoy.move(0, 1)

        expectArraysEqual(hanoy.getPillars()[0], [0, 1])
        expectArraysEqual(hanoy.getPillars()[1], [2])
    })

    test("test lay to pillar with bigger index does nothing", () => {
        hanoy.move(0, 1)
        hanoy.move(0, 1)

        expectArraysEqual(hanoy.getPillars()[0], [0, 1])
        expectArraysEqual(hanoy.getPillars()[1], [2])
    })

    test("test solution solves puzzle", () => {
        hanoy.move(0, 2)
        hanoy.move(0, 1)
        hanoy.move(2, 1)
        hanoy.move(0, 2)
        hanoy.move(1, 0)
        hanoy.move(1, 2)
        hanoy.move(0, 2)

        expectArraysEqual(hanoy.getPillars()[0], [])
        expectArraysEqual(hanoy.getPillars()[1], [])
        expectArraysEqual(hanoy.getPillars()[2], [0, 1, 2])
    })
})