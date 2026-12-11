const App = {};
window.addEventListener("load", function() {
  App.showPost("test");
});
App.showPost = async function(name) {
  try {
    let response = await fetch(`posts/${name}.md`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    let md = await response.text();
	// Set the target
	let target = document.body;
	// Convert the markdown
	const converter = new showdown.Converter({
		extensions: [
			showdownKatex({
				delimiters: [{left: "$$", right: "$$", display: true}, {left: "$", right: "$", display: false}],
				throwOnError: false,
				output: "html",
			}),
		],
	});
	let html = converter.makeHtml(md);
    target.innerHTML = html;
	// Render mathematics
	/*
	renderMathInElement(target, {
		delimiters: [{left: "$$", right: "$$", display: true}, {left: "$", right: "$", display: false}],
		throwOnError: false,
		output: "html",
	});
	*/
	// Get any scripts to execute
	target.querySelectorAll("script").forEach(function(oldScript) {
		let newScript = document.createElement("script");
		newScript.innerHTML = oldScript.innerHTML;
		target.removeChild(oldScript);
		target.appendChild(newScript);
	});
	// Set links to open in new window
	target.querySelectorAll("a[href^='http']").forEach(x => x.setAttribute("target", "_blank"));
  } catch (error) {
    document.body.textContent = "Failed to load post.";
    console.error(error);
  }
};
App.plot = function(options) {
  Highcharts.setOptions({
    accessibility: {enabled: false},
		credits: {enabled: false},
		title: {text: undefined},
		chart: {
      animation: false,
      height: 200,
      style: {fontFamily: "inherit"},
    },
    tooltip: {enabled: false},
    xAxis: {offset: 0},
    yAxis: {endOnTick: false, offset: 0},
		plotOptions: {
      areaspline: {
        marker: {enabled: false},
        dataLabels: {enabled: false},
      },
      column: {
        dataLabels: {enabled: true, crop: false, overflow: "none", format: "{point.y:.3f}"},
        grouping: false,
      },
      line: {
        marker: {enabled: false},
        dataLabels: {enabled: false},
      },
      series: {
        animation: false,
        enableMouseTracking: false,
        name: "",
        showInLegend: false,
      },
      spline: {
        marker: {enabled: false},
        dataLabels: {enabled: false},
      },
      treegraph : {
        borderRadius: 10,
        collapseButton: {enabled: false},
        dataLabels: {
          linkFormat: "{point.link}",
          style: {whiteSpace: "nowrap", fontWeight: "normal"},
          crop: false,
          overflow: "allow",
        },
        fillSpace: true,
        link: {type: "straight"},
        marker: {
          fillColor: "whitesmoke",
          height: 30,
          lineColor: "gray",
          lineWidth: 1,
          symbol: "rect",
        },
        nodeDistance: "100%",
        nodeWidth: "auto",
        reversed: true,
      },
    },
	});
	let div = document.createElement("div")
  	document.currentScript.replaceWith(div);
  	Highcharts.chart(div, options);
};
App.print = function(html) {
	let div = document.createElement("div");
	document.currentScript.replaceWith(div);
	div.outerHTML = html;
};


