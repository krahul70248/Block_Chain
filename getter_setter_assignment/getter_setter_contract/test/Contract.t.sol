// SPDX-License-Identifier: Unlicense
pragma solidity ^0.8.20;

import "../src/SimpleStorage.sol";

contract TestContract {
    SimpleStorage store;

    function setUp() public {
        store = new SimpleStorage();
    }

    function testInitialValueIsZero() public view {
        require(store.getValue() == 0, "initial storage must be zero");
    }

    function testOverwriteValue() public {
        store.setValue(7);
        store.setValue(42);
        require(store.getValue() == 42, "latest value must persist");
    }

    function testMaximumValueAndReset() public {
        store.setValue(type(uint256).max);
        require(store.getValue() == type(uint256).max, "max value");
        store.setValue(0);
        require(store.getValue() == 0, "reset");
    }

    function testFuzzRoundTrip(uint256 value) public {
        store.setValue(value);
        require(store.getValue() == value, "round-trip failed");
    }
}
