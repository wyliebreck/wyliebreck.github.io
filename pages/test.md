# Hello

Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

A set $A$ is a **subset** of a set $B$ if and only if every element of $A$ is an element of $B$:

$$ \forall x (x \in A \rightarrow x \in B) $$

That is, if and only if there is no element of $A$ that is not an element of $B$:

$$ \neg \exists x (x \in A \land x \notin B) $$

We write $A \subseteq B$

# Median as minimizer

- We can think of looking for the **point of best fit** of some numerical values
- If we use least absolute deviation as the measure, we get the median (a median)
- The median of some numbers $x_1, ..., x_n$ is the value that minimises the sum of the absolute deviations

$$ \begin{align*}
s &= \sum_{i=1}^n |x_i - x| \\
  &= \sum_{x_i<x} (x - x_i) + \sum_{x_i>=x} (x_i - x)
\end{align*} $$

<script>(()=>{
  App.plot({
    chart: {height: 400},
  	title: {text: "Population of Australia's Capital Cities on 30 June 2020"},
  	xAxis: {title: {text: "Capital city"}, type: "category",},
  	yAxis: {min: 0, title: {text: "Population"}, tickInterval: 1000000},
  	legend: {enabled: false},
  	series: [{
  	  type: 'column',
  	  dataLabels: {enabled: true},
  		data: [
        ["Adelaide", 1376601],
        ["Brisbane", 2560720],
        ["Canberra", 431380],
        ["Darwin", 147231],
        ["Hobart", 238834],
        ["Melbourne", 5159211],
        ["Perth", 2125114],
        ["Sydney", 5367206],
      ],
  	}]
  });
})()</script>
