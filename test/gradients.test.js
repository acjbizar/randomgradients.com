"use strict";

var assert = require("assert");
var fs = require("fs");
var vm = require("vm");
var path = require("path");
var html = fs.readFileSync(path.join(__dirname, "../www/index.html"), "utf8");
var match = html.match(/<script id="gradient-script">([\s\S]*?)<\/script>/);
assert.ok(match, "Inline gradient script is present");
var source = match[1];

function run(values, supported) {
    var index = 0;
    var writes = 0;
    var image = "";
    var style = {};
    Object.defineProperty(style, "backgroundImage", {
        get: function () { return image; },
        set: function (value) {
            if (value === "none" || supported(value)) {
                image = value;
                if (value !== "none") { writes++; }
            }
        }
    });
    var button = {};
    var math = Object.create(Math);
    math.random = function () { return values[index++] === undefined ? 0 : values[index - 1]; };
    vm.runInNewContext(source, {
        Math: math,
        document: {
            documentElement: { style: style },
            getElementById: function (id) {
                assert.strictEqual(id, "shuffle");
                return button;
            }
        }
    });
    return { button: button, style: style, writes: function () { return writes; } };
}

[0.25, 0.75].forEach(function (radial) {
    [0.25, 0.75].forEach(function (count) {
        [0.25, 0.75].forEach(function (vertical) {
            var values = [radial, count];
            if (radial < 0.5) { values.push(vertical); }
            var result = run(values, function () { return true; });
            var expected = radial > 0.5 ? "radial-gradient(ellipse at center,"
                : "linear-gradient(to " + (vertical > 0.5 ? "bottom" : "right") + ",";
            assert.ok(result.style.backgroundImage.indexOf(expected) === 0);
            assert.strictEqual(result.style.backgroundImage.match(/#[0-9A-F]{6}/g).length, count > 0.5 ? 2 : 3);
            assert.strictEqual(result.writes(), 1);
            assert.strictEqual(result.button.ontouchstart, undefined);
            assert.strictEqual(result.button.ontouchend, undefined);
            assert.strictEqual(result.button.onpointerup, undefined);
            result.button.onclick();
            assert.strictEqual(result.writes(), 2);
            result.button.onclick();
            assert.strictEqual(result.writes(), 3);
        });
    });
});

var fallback = run([0.75, 0.75], function (value) {
    return value.indexOf("-webkit-") === 0;
});
assert.ok(fallback.style.backgroundImage.indexOf("-webkit-radial-gradient(") === 0);
var solid = run([0.25, 0.75, 0.25], function () { return false; });
assert.strictEqual(solid.style.backgroundImage, "none");
assert.ok(/^#[0-9A-F]{6}$/.test(solid.style.backgroundColor));
console.log("Gradient generation, activation and CSS fallback checks passed.");
