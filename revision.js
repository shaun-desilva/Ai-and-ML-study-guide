const recordingRevision = [
  {
    heading: "Revision recording · topic map",
    html: `<p>These notes follow sampled screens from the revision session. The times are approximate places to look in the recording.</p>
<div class="table-scroll"><table><thead><tr><th scope="col">Approx. time</th><th scope="col">What to review</th></tr></thead><tbody>
<tr><td>0:05–0:14</td><td>Evolution of AI, rule-based and data-driven AI, and intelligent agents</td></tr>
<tr><td>0:23</td><td>Informed search and heuristics</td></tr>
<tr><td>0:41</td><td>Supervised, unsupervised and reinforcement learning</td></tr>
<tr><td>0:50–0:59</td><td>Neurons, linear separability, deep networks and training. Time series appears near the end of this review.</td></tr>
<tr><td>1:08–1:41</td><td>2025 paper walkthrough. MCQs at about 1:08, clustering at 1:17, regression at 1:26, and the resort chromosome and fitness at 1:35–1:41.</td></tr>
</tbody></table></div>`
  },
  {
    heading: "Revision notes · AI and search",
    html: `<ul>
<li><strong>Rule-based AI:</strong> people write the if–then rules. Unexpected variations, such as a partly hidden sign, are difficult to anticipate.</li>
<li><strong>Data-driven AI:</strong> a model learns patterns from examples. Deep learning uses neural networks with multiple layers.</li>
<li><strong>Intelligent agent:</strong> perceive the environment, decide, then act. Sensors provide observations and actuators carry out actions.</li>
<li><strong>State-space search:</strong> a state records the current situation. In the water-jug problem it gives the amount in each jug, while pouring is an action.</li>
<li><strong>Informed search:</strong> use a heuristic to estimate which states are promising. Exhaustive search can become impractical as the number of possibilities grows.</li>
</ul>`
  },
  {
    heading: "Revision notes · learning types and policy",
    html: `<ul>
<li><strong>Supervised learning:</strong> learn from labelled examples. Classification predicts a category and regression predicts a number.</li>
<li><strong>Unsupervised learning:</strong> discover structure without target labels. Clustering finds similar groups.</li>
<li><strong>Reinforcement learning:</strong> the agent observes a state, takes an action, and receives a reward. It learns to choose actions that improve long-term reward.</li>
<li><strong>Policy:</strong> π(a | s) describes the probability of choosing action a in state s for a stochastic policy.</li>
</ul>`
  },
  {
    heading: "Revision notes · neural networks and time series",
    html: `<ul>
<li><strong>Neuron:</strong> calculate a weighted sum, add the bias, then apply the activation function. A single neuron with a monotonic activation gives a linear classification boundary at a fixed threshold.</li>
<li><strong>Deep network:</strong> multiple hidden layers with nonlinear activations can learn more complex boundaries. A CNN uses filters to detect local patterns.</li>
<li><strong>Backpropagation</strong> computes gradients. <strong>Gradient descent</strong> uses those gradients to update the weights and reduce the loss.</li>
<li><strong>Time series:</strong> order matters. ACF and PACF help choose model orders. In ARIMA(p, d, q), p counts autoregressive lags, d is the differencing order, and q counts lagged error terms.</li>
</ul>`
  },
  {
    heading: "Revision notes · worked paper checkpoints",
    html: `<ul>
<li><strong>Clustering:</strong> explain why it is unsupervised, name a distance measure, read a dendrogram cut, and interpret the Silhouette Score.</li>
<li><strong>Linear regression:</strong> use calories as the input and tastiness as the target. Fit by minimising squared prediction errors. State what R² describes and distinguish fit on the sample from performance on new items.</li>
<li><strong>Resort genetic algorithm:</strong> one bit per activity. Set a bit to 1 to include that activity. Add only the values for the 1 bits. For the recording’s illustrated selection 11010, the earnings are 5 + 3 + 4 = 12.</li>
</ul>`
  }
];

const revisionContent = {
  title: "Revision and the 2025 paper",
  sections: [
    ...recordingRevision,
    {
      heading: "September 2025 past paper",
      html: `<p><strong>University of Kelaniya · IMIT 53473</strong> · 5 questions · 100 marks · 2½ hours.</p>
<p><a href="./assets/2025-exam-paper.pdf">Open the original exam paper (PDF)</a> · <a href="./assets/2025-worked-answers.pdf">Open the worked answer script (PDF)</a></p>
<p>The headings below summarise each prompt. Use the original paper for the exact wording.</p>`
    },
    {
      heading: "2025 Q1 · Multiple choice (30 marks)",
      html: `<div class="table-scroll"><table><thead><tr><th scope="col">No.</th><th scope="col">Answer</th><th scope="col">Why</th></tr></thead><tbody>
<tr><td>1</td><td>A</td><td>Fixed rules struggle with stop signs under occlusion, weather changes and other variation.</td></tr>
<tr><td>2</td><td>D</td><td>Large language models are a machine learning application specialised in language.</td></tr>
<tr><td>3</td><td>C</td><td>Of the options, machines that can think, reason and learn best express the broad aim of AI.</td></tr>
<tr><td>4</td><td>A</td><td>Historical hiring bias can produce unfair discrimination in model decisions.</td></tr>
<tr><td>5</td><td>B</td><td>An agent perceives through sensors and acts through actuators.</td></tr>
<tr><td>6</td><td>B</td><td>A state gives the current amount of water in both jugs.</td></tr>
<tr><td>7</td><td>C</td><td>IoT devices extend what the agent can sense and control.</td></tr>
<tr><td>8</td><td>B</td><td>Chess has too many possible move sequences for exhaustive search.</td></tr>
<tr><td>9</td><td>D</td><td>Gradient descent updates parameters to minimise the cost function.</td></tr>
<tr><td>10</td><td>D</td><td>Backpropagation calculates gradients of the loss with respect to network weights.</td></tr>
<tr><td>11</td><td>D</td><td>For linearly separable data, a straight line splits the two classes in the plot.</td></tr>
<tr><td>12</td><td>A</td><td>Boosting adds models in sequence to address earlier errors.</td></tr>
<tr><td>13</td><td>B</td><td>A random forest combines predictions from many randomised decision trees.</td></tr>
<tr><td>14</td><td>B</td><td>Reinforcement learning trains an agent through rewards from interaction.</td></tr>
<tr><td>15</td><td>C</td><td>Nonlinear activation functions help networks learn complex patterns.</td></tr>
</tbody></table></div>`
    },
    {
      heading: "2025 Q2 · Clustering (20 marks)",
      html: `<h4>(a) Why clustering is unsupervised · 5 marks</h4>
<ul><li>There are <strong>no target labels</strong> giving the correct group for each observation.</li><li>The algorithm finds groups using similarity or distance between features.</li><li>Example: group customers by spending and visit frequency without being given their segments.</li></ul>
<h4>(b) Name two distances and explain one · 5 marks</h4>
<ul><li>Name <strong>Euclidean distance</strong> and <strong>Manhattan distance</strong>.</li><li>Euclidean distance is straight-line distance. Square the coordinate differences, add them, and take the square root.</li><li>Between (2, 2) and (5, 6), the distance is √(3² + 4²) = <strong>5</strong>.</li></ul>
<h4>(c) Use of a dendrogram · 5 marks</h4>
<ul><li>Each leaf represents an observation. Branch joins show which clusters merge.</li><li>The merge height represents the linkage distance.</li><li>Cut horizontally to choose the groups. The number of branches crossed gives the number of clusters. A large gap between merge heights can guide the cut.</li></ul>
<h4>(d) Silhouette Score · 5 marks</h4>
<ul><li>a = average distance to other points in the same cluster. b = smallest mean distance to another cluster.</li><li>s = (b − a) ÷ max(a, b). For a = 2 and b = 8, s = <strong>0.75</strong>.</li><li>Near +1 means a good fit. Near 0 means a boundary point. A negative score suggests another cluster may fit better.</li><li>Compare average scores across candidate clusterings on the same data and distance measure.</li></ul>`
    },
    {
      heading: "2025 Q3 · Genetic algorithms (20 marks)",
      html: `<h4>(a) Why genetic algorithms are useful · 3 marks</h4>
<ul><li>Search many candidate solutions without exhausting a large search space.</li><li>Selection favours fitter candidates. Crossover combines parts of solutions. Mutation introduces variation.</li><li>The method can find a good solution without guaranteeing the global optimum.</li></ul>
<h4>(b)(I) Chromosome · 2 marks</h4>
<ul><li>Use five bits x₁x₂x₃x₄x₅, corresponding to A1 through A5. A 1 includes the activity and a 0 excludes it.</li></ul>
<h4>(b)(II) Objective and fitness · 5 marks</h4>
<ul><li>Assume activity values add and there is no capacity limit.</li><li>Maximise f(x) = 5x₁ + 3x₂ + 6x₃ + 4x₄ + 2x₅.</li><li>For 10110, fitness = 5 + 6 + 4 = <strong>$15</strong>.</li></ul>
<h4>(b)(III) Selection, crossover and mutation · 10 marks</h4>
<div class="table-scroll"><table><thead><tr><th scope="col">Candidate</th><th scope="col">Chromosome</th><th scope="col">Fitness</th></tr></thead><tbody>
<tr><td>P1</td><td>10110</td><td>$15</td></tr><tr><td>P2</td><td>01001</td><td>$5</td></tr><tr><td>P3</td><td>11100</td><td>$14</td></tr><tr><td>P4</td><td>00111</td><td>$12</td></tr></tbody></table></div>
<ol><li><strong>Selection:</strong> In two size-2 tournaments, P1 beats P2 and P3 beats P4.</li><li><strong>One-point crossover:</strong> Cut 10|110 and 11|100 after bit 2. Swap the right halves to obtain 10100 ($11) and 11110 ($18).</li><li><strong>Mutation:</strong> Flip the final bit of 11110 from 0 to 1. The child 11111 earns <strong>$20</strong>. The other child stays unchanged.</li></ol>
<p>With every value positive and no limit specified, choosing all five activities is optimal.</p>`
    },
    {
      heading: "2025 Q4 · Neural networks and reinforcement learning (20 marks)",
      html: `<h4>(a) Why one neuron is often insufficient · 4 marks</h4>
<ul><li>A single neuron forms one weighted sum. With a monotonic activation and a fixed threshold, its decision boundary is linear.</li><li>It cannot separate XOR with one line.</li><li>Multiple layers with nonlinear activations learn intermediate features and combine them into more complex boundaries.</li></ul>
<h4>(b) Artificial neuron · 4 marks</h4>
<figure class="study-figure"><ol class="study-flow"><li>Inputs x₁, x₂, …</li><li>Multiply by weights wᵢ</li><li>Add bias: z = Σwᵢxᵢ + b</li><li>Activation: output = f(z)</li></ol></figure>
<ul><li>Inputs are feature values. Weights control their influence. Bias shifts the weighted sum. The activation transforms that sum into the output.</li></ul>
<h4>(c) Deep neural network and examples · 4 marks</h4>
<ul><li>A deep network has multiple hidden layers that learn successive representations.</li><li><strong>CNN:</strong> shared filters detect local features, for example in images.</li><li><strong>Deep RNN:</strong> stacked recurrent layers, such as stacked LSTMs, process ordered sequences.</li></ul>
<h4>(d) State, action, reward and policy · 4 marks</h4>
<ul><li><strong>State:</strong> the robot’s current grid cell.</li><li><strong>Action:</strong> move up, down, left or right.</li><li><strong>Reward:</strong> +10 for the goal and −1 for each move.</li><li><strong>Policy:</strong> the rule or probability distribution used to choose an action from a state.</li></ul>
<h4>(e) Neural networks in reinforcement learning · 4 marks</h4>
<ul><li>Use a network to approximate a policy or value function when a lookup table is impractical.</li><li>A <strong>deep Q-network (DQN)</strong> can read a game image and estimate a Q-value for each action.</li><li>Train it on state, action, reward and next-state experience. Compare its prediction with reward plus discounted expected future value.</li><li>Exploration helps the agent try actions it has not learned to value yet.</li></ul>`
    },
    {
      heading: "2025 Q5 · Linear regression (10 marks)",
      html: `<h4>(I) Fit the line to the six observations · 5 marks</h4>
<ol><li>Use calories as x and tastiness as y. Fit ŷ = b₀ + b₁x by <strong>ordinary least squares</strong>, minimising the sum of squared residuals.</li><li>The means are x̄ = 171.6667 and ȳ = 73.3333.</li><li>Slope = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)² = 9,316.6667 ÷ 48,433.3333 ≈ <strong>0.19236</strong>.</li><li>Intercept = ȳ − b₁x̄ ≈ <strong>40.3114</strong>. Thus ŷ = 40.3114 + 0.19236x.</li><li>For I19 at 200 calories, predict 78.78. The actual score is 90, so the residual is about +11.22.</li></ol>
<h4>(II) Interpret the printed OLS output · 5 marks</h4>
<ul><li>Printed R² = <strong>0.902</strong>, meaning 90.2% of in-sample tastiness variation is explained. Adjusted R² is 0.878.</li><li>The printed slope is 0.2046: 100 extra calories are associated with about 20.46 more tastiness points.</li><li>The reported slope p-value is 0.004 and its 95% confidence interval (0.110, 0.299) excludes zero.</li><li>These are in-sample results for six observations. Check residuals and performance on new data before relying on the predictions.</li></ul>
<p><strong>Paper discrepancy:</strong> Part I's six rows give R² ≈ 0.82084 and the fitted coefficients above. Part II's printed output reports slope 0.2046 and intercept 34.1276. Interpret part II using the printed figures.</p>`
    }
  ]
};
