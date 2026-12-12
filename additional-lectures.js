lessons[12] = {
  title: "Neural Networks in Practice: ADALINE, XOR and MLPs",
  sections: [
    {
      heading: "What to revise",
      html: `<ul><li><strong>Linear separability:</strong> one straight boundary can separate some datasets, while XOR needs a nonlinear model.</li><li><strong>ADALINE:</strong> learn from the continuous linear output using squared error, then apply a threshold for classification.</li><li><strong>Multilayer perceptron (MLP):</strong> hidden units learn intermediate patterns that the output layer combines.</li><li><strong>Validation:</strong> use validation loss to choose when to stop training and keep test data for final evaluation.</li></ul>
<p><strong>Recording checkpoints:</strong> around 0:09 TensorFlow Playground, 0:28 hidden-layer diagram, 0:47 Orange, 1:07–1:46 ADALINE and sample predictions, 2:05 nonlinear patterns, 2:24–2:44 preprocessing and model training.</p>`
    },
    {
      heading: "Feedforward networks and backpropagation",
      html: `<figure class="study-figure"><figcaption>A training step</figcaption><ol class="study-flow"><li>Input features</li><li>Hidden units learn intermediate patterns</li><li>Output gives a prediction</li><li>Loss measures error</li><li>Backpropagation computes gradients</li><li>Optimiser updates weights</li></ol></figure>
<ul><li>In a <strong>dense layer</strong>, each unit receives the preceding layer’s outputs. It forms a weighted sum plus bias and applies an activation.</li><li>Nonlinear activations such as <strong>ReLU</strong> let stacked layers learn nonlinear decision boundaries.</li><li><strong>Backpropagation</strong> computes gradients. An optimiser such as Adam uses them to update parameters.</li></ul>`
    },
    {
      heading: "ADALINE and linear separability",
      html: `<ul><li><strong>ADALINE</strong> means Adaptive Linear Neuron. Its net input is z = Σwᵢxᵢ + b.</li><li>During training, minimise squared error using the continuous z. For classification with targets −1 and +1, predict by thresholding z at zero.</li><li>The <strong>learning rate</strong> controls update size. An <strong>epoch</strong> is one pass through training examples.</li><li>A single linear boundary cannot separate <strong>XOR</strong>: the positive points lie at opposite corners. More training cannot remove a limitation of the model class.</li></ul>
<div class="table-scroll"><table><thead><tr><th scope="col">x₁</th><th scope="col">x₂</th><th scope="col">XOR target</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>0</td></tr></tbody></table></div>`
    },
    { heading: "Try the XOR decision boundary", html: "<p>Compare one straight boundary with a model that combines two threshold units.</p>" },
    {
      heading: "Practical classification workflow",
      html: `<ol><li>Select the target and separate it from the input features. In the notebook, the binary target is encoded as 0 or 1.</li><li>Use ordinal encoding for categories with an order. Fit preprocessing on the training data and apply it to validation and test data.</li><li>Train the neural network. The sampled notebook uses Adam and binary cross-entropy, and tracks accuracy, AUC, precision, recall and F1.</li><li>Watch <strong>validation loss</strong>. Early stopping after several epochs without improvement helps limit overfitting. Restoring the best weights keeps the best monitored checkpoint.</li></ol>`
    }
  ],
  quiz: [
    {prompt:"What value does ADALINE use to calculate training error?",options:["The continuous linear output","The thresholded class only","The input label as its prediction"],correct:0},
    {prompt:"Why can’t one linear boundary represent XOR?",options:["XOR has too many inputs","Its positive points are on opposite corners","The learning rate must be 1"],correct:1},
    {prompt:"What should guide early stopping in the example?",options:["The final test score","The number of features","Validation loss"],correct:2}
  ]
};

lessons[15] = {
  title: "Time-Series Forecasting, Recurrent Networks and Fuzzy Logic",
  sections: [
    {
      heading: "What to revise",
      html: `<ul><li><strong>Time series:</strong> preserve time order. Identify trend and seasonality, and check stationarity before fitting an ARIMA-style model.</li><li><strong>RNN:</strong> use a hidden state to carry information from earlier steps in a sequence.</li><li><strong>Fuzzy logic:</strong> represent concepts such as “warm” or “good” by degrees of membership and combine rules.</li></ul>
<p><strong>Recording checkpoints:</strong> around 0:30 statistical forecasting and stationarity, 0:51 time-series data issues, 1:12–1:54 recurrent networks, 2:15 fuzzy logic, 2:36 membership functions, and 2:56 combining rules.</p>`
    },
    {
      heading: "Time-series forecasting and ARIMA",
      html: `<ul><li>Check the series for a changing level, trend or a repeating seasonal pattern. Keep observations in chronological order when evaluating forecasts.</li><li><strong>Stationarity:</strong> under weak stationarity, the mean and variance are stable and covariance depends on the lag. First differencing subtracts the previous value from the current one.</li><li><strong>ACF</strong> measures correlation at a lag. <strong>PACF</strong> measures that lag’s direct linear relationship after accounting for shorter lags.</li></ul>
<figure class="study-figure"><figcaption>ARIMA(p, d, q)</figcaption><ol class="study-flow"><li><strong>p:</strong> lags of the modelled series</li><li><strong>d:</strong> order of differencing</li><li><strong>q:</strong> lags of forecast errors</li></ol></figure>
<p><strong>SARIMA</strong> adds seasonal structure. <strong>ARIMAX</strong> includes external predictors. White-noise residuals have no systematic autocorrelation left to model.</p>`
    },
    {
      heading: "Recurrent neural networks",
      html: `<figure class="study-figure"><figcaption>Unroll the same recurrent cell across time</figcaption><ol class="study-flow"><li>Read x₁ and form hidden state h₁</li><li>Read x₂ and combine it with h₁ to form h₂</li><li>Read x₃ and combine it with h₂</li></ol></figure>
<ul><li>A recurrent cell uses the <strong>same learned weights</strong> across time steps. Its hidden state carries context from previous inputs.</li><li>For next-step forecasting, use a window of past observations as input and the next observation as the target. Keep later observations separate during evaluation.</li><li>Unlike an ordinary feedforward model with one isolated input, a recurrent model explicitly feeds its earlier hidden state into the next step.</li></ul>`
    },
    {
      heading: "Fuzzy sets and inference",
      html: `<ul><li>A <strong>crisp set</strong> assigns membership 0 or 1. A <strong>fuzzy set</strong> gives a membership degree between 0 and 1. That degree describes how well a value fits a label.</li><li>A <strong>membership function</strong> maps a numerical input to a degree. The lecture shows triangular, trapezoidal, singleton, Gaussian and piecewise-linear examples.</li><li><strong>Linguistic variables</strong> use labels such as poor, good or excellent for service quality. Adjacent categories can overlap.</li></ul>
<figure class="study-figure"><figcaption>From numerical input to a recommendation</figcaption><ol class="study-flow"><li>Fuzzify: calculate membership degrees</li><li>Evaluate IF–THEN rules</li><li>Aggregate the rule outputs</li><li>Defuzzify if a single numeric output is needed</li></ol></figure>
<p><strong>Example:</strong> if service is good, then tip is medium. If service is excellent or food is delicious, then tip is generous. The lecture illustrates how multiple rule outputs can be combined, for example with maximum aggregation.</p>`
    },
    { heading: "Try a triangular membership function", html: "<p>This illustrative graph maps temperature to a degree of membership in the label “warm.”</p>" }
  ],
  quiz: [
    {prompt:"What distinguishes an RNN from an ordinary feedforward network?",options:["It never uses weights","It carries a hidden state to later steps","It ignores the order of observations"],correct:1},
    {prompt:"What does d mean in ARIMA(p, d, q)?",options:["The order of differencing","How many datasets were collected","The number of residual lags"],correct:0},
    {prompt:"What does a fuzzy membership of 0.6 for “warm” describe?",options:["A fixed threshold at 60 degrees","The probability the thermometer is broken","The degree to which the input fits “warm”"],correct:2}
  ]
};
