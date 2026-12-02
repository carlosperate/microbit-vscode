#include "MicroBit.h"

MicroBit uBit;

int main() {
    uBit.init();

    int presses = 0;
    while (true) {
        uBit.display.scroll("HELLO WORLD");
        uBit.sleep(500);
        if (uBit.buttonA.wasPressed()) {
            presses = presses + 1;
            uBit.display.scroll(presses);
            uBit.sleep(1000);
        }
    }
}
