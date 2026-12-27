let Browsers = ["Chrome", "Firefox", "Safari", "Edge"];
console.log("Length of Browsers: ",Browsers.length);

Browsers.pop("Edge");
console.log("Removed Browser is: ",Browsers);

for (let i = 0; i < Browsers.length; i++) {
    console.log("Browser is: ",Browsers[i]);
    if (Browsers[i] === "Firefox") {
        console.log("Firefox not supported in Automation: ");
    }
}
