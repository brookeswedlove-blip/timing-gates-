input.onButtonPressed(Button.A, function () {
    PO = control.eventTimestamp()
    basic.clearScreen()
    basic.showLeds(`
        # . . . .
        # . . . .
        # . . . .
        # . . . .
        # . . . .
        `)
})
input.onButtonPressed(Button.B, function () {
    P1 = control.eventTimestamp()
    basic.showLeds(`
        # . . . #
        # . . . #
        # . . . #
        # . . . #
        # . . . #
        `)
    D = P1 - PO
    for (let index = 0; index < 3; index++) {
        basic.pause(100)
        basic.showString("" + (D))
    }
})
let D = 0
let P1 = 0
let PO = 0
basic.showLeds(`
    . . . . .
    . . . . .
    . . # . .
    . . . . .
    . . . . .
    `)
