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
    let converter = new showdown.Converter();
	let html = converter.makeHtml(md);
    document.body.innerHTML = html;
	App.renderMath();
  } catch (error) {
    document.body.textContent = "Failed to load post.";
    console.error(error);
  }
};
App.renderMath = function() {
	renderMathInElement(document.body, {
		delimiters: [
			{left: "$$", right: "$$", display: true},
			{left: "$", right: "$", display: false},
		],
		throwOnError: false,
		output: "html",
	});
};
