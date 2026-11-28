const { makeLesson } = require('./stage-hl-part1.cjs');

const LESSONS_PART2 = [
  // =========================================================================
  // UNIT 47: Mathematics for Machine Learning (Stage K Part 1)
  // =========================================================================
  makeLesson(47, 'Mathematics for Machine Learning', '47.1', 'Linear Algebra: Vectors & Matrices', 'linear_algebra_vectors_matrices', 'ml_linear_algebra', ['46.7'],
    ['Represent feature vectors and weight matrices in Python', 'Compute dot products, norms, and cosine similarity', 'Understand vector projection and orthogonality', 'Implement vector arithmetic cleanly'],
    {
      micro1: {
        content: `### Vectors & Dot Products\n\nIn Machine Learning, every data point is a **vector** of numbers, and a linear model computes a **dot product** \`w · x + b\`.\n\n\`\`\`python\ndef dot(a: list[float], b: list[float]) -> float:\n    return sum(x * y for x, y in zip(a, b))\n\nprint(dot([1, 2, 3], [4, 5, 6]))  # 1*4 + 2*5 + 3*6 = 32\n\`\`\``,
        explanation: 'The dot product measures alignment between two vectors and powers linear layers and attention.',
        mental_model: 'Dot product = multiply corresponding features and sum them into a single similarity/score.'
      },
      micro2: {
        content: `### L2 Norm & Cosine Similarity\n\nThe **L2 norm** \`||v||\` is a vector's Euclidean length. Dividing \`dot(a, b)\` by \`||a|| * ||b||\` gives **cosine similarity** in \`[-1, 1]\`.\n\n\`\`\`python\nvec = [3.0, 4.0]\nnorm = sum(x * x for x in vec) ** 0.5\nprint(norm)  # 5.0\n\`\`\``,
        explanation: 'Cosine similarity ignores vector magnitude and compares direction only—ideal for text embeddings.',
        mental_model: 'L2 norm is the Pythagorean distance from the origin.'
      },
      mcqs: [
        { prompt: 'If two non-zero vectors have a dot product of `0`, what is their geometric relationship?', options: ['They are orthogonal (perpendicular, 90 degrees)', 'They are identical', 'They point in opposite directions', 'They have zero length'], correct_answer: 'They are orthogonal (perpendicular, 90 degrees)', explanation: '`cos(90°) = 0`, so orthogonal vectors have zero dot product.' },
        { prompt: 'What is the L2 norm of `[3, 4]`?', options: ['5.0', '7.0', '25.0', '3.5'], correct_answer: '5.0', explanation: '`sqrt(3^2 + 4^2) = sqrt(25) = 5.0`.' },
        { prompt: 'Why is cosine similarity preferred over Euclidean distance for comparing document embeddings?', options: ['It measures semantic angle regardless of document length/magnitude', 'It avoids multiplication', 'It only works on integers', 'It always returns 0'], correct_answer: 'It measures semantic angle regardless of document length/magnitude', explanation: 'Two documents on the same topic have similar angles even if one is longer.' }
      ],
      preds: [
        { code: 'a, b = [2, -1], [3, 6]\nprint(sum(x * y for x, y in zip(a, b)))', options: ['0', '12', '-6', '6'], correct_answer: '0', explanation: '`2*3 + (-1)*6 = 6 - 6 = 0` (orthogonal!).' },
        { code: 'v = [1, 2, 2]\nprint(sum(x**2 for x in v) ** 0.5)', options: ['3.0', '5.0', '9.0', '2.0'], correct_answer: '3.0', explanation: '`sqrt(1 + 4 + 4) = sqrt(9) = 3.0`.' }
      ],
      blanks: [
        { prompt: 'Compute the Euclidean (L2) norm of vector `v`:\n`norm = sum(x ** 2 for x in v) ___ 0.5`', correct_answer: '**', accepted_answers: ['**'], explanation: 'Raising to `0.5` computes the square root.' },
        { prompt: 'Two vectors are ___ when their dot product equals 0.', correct_answer: 'orthogonal', accepted_answers: ['orthogonal', 'perpendicular'], explanation: 'Orthogonal vectors meet at a 90-degree angle.' }
      ],
      orders: [
        { prompt: 'Order the steps to compute cosine similarity:', options: ['Divide dot product by (norm_a * norm_b)', 'Compute dot(a, b)', 'Compute L2 norms norm_a and norm_b'], correct_answer: ['Compute dot(a, b)', 'Compute L2 norms norm_a and norm_b', 'Divide dot product by (norm_a * norm_b)'], explanation: 'Numerator (dot) and denominators (norms), then divide.' },
        { prompt: 'Order the lines to normalize a vector to unit length:', options: ['unit = [x / norm for x in v]', 'v = [3, 4]', 'norm = sum(x*x for x in v) ** 0.5'], correct_answer: ['v = [3, 4]', 'norm = sum(x*x for x in v) ** 0.5', 'unit = [x / norm for x in v]'], explanation: 'Define `v`, compute `norm`, then divide each component.' }
      ],
      fixes: [
        { prompt: 'Fix `cosine_similarity(a, b)` so zero-length vectors return `0.0` instead of `ZeroDivisionError`.', starter_code: 'def cosine_similarity(a: list, b: list) -> float:\n    d = sum(x*y for x, y in zip(a, b))\n    na = sum(x*x for x in a) ** 0.5\n    nb = sum(y*y for y in b) ** 0.5\n    return d / (na * nb)\n', solution_code: 'def cosine_similarity(a: list, b: list) -> float:\n    d = sum(x * y for x, y in zip(a, b))\n    na = sum(x * x for x in a) ** 0.5\n    nb = sum(y * y for y in b) ** 0.5\n    if na == 0 or nb == 0: return 0.0\n    return round(d / (na * nb), 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert cosine_similarity([0, 0], [1, 2]) == 0.0 and cosine_similarity([1, 0], [1, 0]) == 1.0', description: 'Guard zero-norm vectors' }], explanation: 'Check `na == 0 or nb == 0` before dividing.' },
        { prompt: 'Fix `l1_norm(v)` so it sums absolute values instead of raw signed values.', starter_code: 'def l1_norm(v: list) -> float:\n    return sum(v)\n', solution_code: 'def l1_norm(v: list) -> float:\n    return sum(abs(x) for x in v)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert l1_norm([-3, 4, -2]) == 9', description: 'L1 Manhattan norm' }], explanation: 'L1 norm is the sum of `abs(x)` across all components.' }
      ],
      writes: [
        { prompt: 'Write `dot_product(a: list[float], b: list[float]) -> float` raising `ValueError` if lengths differ.', starter_code: 'def dot_product(a: list, b: list) -> float:\n    pass\n', solution_code: 'def dot_product(a: list, b: list) -> float:\n    if len(a) != len(b):\n        raise ValueError("Vector length mismatch")\n    return sum(x * y for x, y in zip(a, b))\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert dot_product([1, 2, 3], [4, 5, 6]) == 32', description: 'Dot product with shape check' }], explanation: 'Validate matching lengths, then sum element-wise products.' },
        { prompt: 'Write `euclidean_distance(a: list[float], b: list[float]) -> float` rounded to 4 decimal places.', starter_code: 'def euclidean_distance(a: list, b: list) -> float:\n    pass\n', solution_code: 'def euclidean_distance(a: list, b: list) -> float:\n    return round(sum((x - y) ** 2 for x, y in zip(a, b)) ** 0.5, 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert euclidean_distance([0, 0], [3, 4]) == 5.0', description: 'Euclidean distance' }], explanation: 'Take the square root of the sum of squared differences.' },
        { prompt: 'Write `unit_vector(v: list[float]) -> list[float]` dividing each element by the L2 norm.', starter_code: 'def unit_vector(v: list) -> list:\n    pass\n', solution_code: 'def unit_vector(v: list) -> list:\n    norm = sum(x * x for x in v) ** 0.5\n    if norm == 0: return [0.0 for _ in v]\n    return [round(x / norm, 4) for x in v]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert unit_vector([3, 4]) == [0.6, 0.8]', description: 'Normalize to unit vector' }], explanation: 'Divide each coordinate by `norm`.' }
      ]
    }
  ),

  makeLesson(47, 'Mathematics for Machine Learning', '47.2', 'Matrix Multiplication & Eigenvalues', 'matrix_multiplication_eigenvalues', 'ml_matrices', ['47.1'],
    ['Multiply matrices and check inner dimension compatibility', 'Compute matrix transposes', 'Understand eigenvalues/eigenvectors and PCA intuition', 'Implement matrix-vector and matrix-matrix multiplication'],
    {
      micro1: {
        content: `### Matrix Multiplication (\`A @ B\`)\n\nTo multiply an \`(m x k)\` matrix \`A\` by a \`(k x n)\` matrix \`B\`, inner dimensions \`k\` must match, producing an \`(m x n)\` matrix.\n\n\`\`\`python\ndef transpose(m: list[list]) -> list[list]:\n    return [list(col) for col in zip(*m)]\n\nprint(transpose([[1, 2, 3], [4, 5, 6]]))\n\`\`\``,
        explanation: 'Every neural network layer is fundamentally a matrix multiplication `X @ W + b`.',
        mental_model: 'Cell `(i, j)` of `A @ B` is the dot product of row `i` of `A` with column `j` of `B`.'
      },
      micro2: {
        content: `### Eigenvectors & Dimensionality Reduction (PCA)\n\nAn **eigenvector** of matrix \`A\` is a non-zero vector whose direction does not change when multiplied by \`A\` (\`Av = lambda * v\`). Principal Component Analysis (PCA) uses eigenvectors of the covariance matrix to find directions of maximum variance.\n\n\`\`\`python\n# Verify Av == lambda * v for diagonal matrix [[2, 0], [0, 5]] and v = [0, 1]\nprint([2*0 + 0*1, 0*0 + 5*1])  # 5 * [0, 1]\n\`\`\``,
        explanation: 'Eigenvectors reveal the natural axes of a linear transformation.',
        mental_model: 'Most vectors spin when multiplied by a matrix; eigenvectors only stretch or shrink by `lambda`.'
      },
      mcqs: [
        { prompt: 'If matrix `A` has shape `(4, 3)` and `B` has shape `(3, 5)`, what is the shape of `A @ B`?', options: ['(4, 5)', '(3, 3)', '(5, 4)', 'Incompatible shapes'], correct_answer: '(4, 5)', explanation: 'Inner dimensions `(3 == 3)` match; outer dimensions `(4, 5)` form the output shape.' },
        { prompt: 'What does `list(zip(*matrix))` compute in Python?', options: ['The transpose of `matrix`', 'The inverse of `matrix`', 'The determinant', 'The trace'], correct_answer: 'The transpose of `matrix`', explanation: 'Unpacking rows into `zip` pairs column elements together.' },
        { prompt: 'In `A v = lambda v`, what is `lambda` called?', options: ['Eigenvalue', 'Learning rate', 'Bias term', 'Gradient'], correct_answer: 'Eigenvalue', explanation: 'The scalar scaling factor `lambda` is the eigenvalue corresponding to eigenvector `v`.' }
      ],
      preds: [
        { code: 'm = [[1, 2], [3, 4]]\nprint(sum(m[i][i] for i in range(len(m))))', options: ['5', '10', '4', '6'], correct_answer: '5', explanation: 'The matrix trace (sum of main diagonal `1 + 4`) is `5`.' },
        { code: 'm = [[1, 2, 3], [4, 5, 6]]\nt = [list(c) for c in zip(*m)]\nprint(len(t), len(t[0]))', options: ['3 2', '2 3', '3 3', '2 2'], correct_answer: '3 2', explanation: 'Transposing `(2, 3)` produces `(3, 2)`.' }
      ],
      blanks: [
        { prompt: 'Matrix multiplication `A @ B` requires `A.shape[1] == B.shape[___]`.', correct_answer: '0', accepted_answers: ['0'], explanation: 'Columns of `A` must equal rows of `B` (`shape[0]`).' },
        { prompt: 'In Python, `A ___ B` performs matrix multiplication on NumPy/PyTorch tensors.', correct_answer: '@', accepted_answers: ['@'], explanation: 'PEP 465 introduced `@` as the dedicated matrix multiplication operator.' }
      ],
      orders: [
        { prompt: 'Order the steps of matrix multiplication `C = A @ B`:', options: ['Store dot product in C[i][j]', 'Verify cols(A) == rows(B)', 'Take dot product of row i of A and col j of B'], correct_answer: ['Verify cols(A) == rows(B)', 'Take dot product of row i of A and col j of B', 'Store dot product in C[i][j]'], explanation: 'Validate inner dimensions -> compute row-col dot product -> assign.' },
        { prompt: 'Order the lines to compute the transpose of `M`:', options: ['T = [list(col) for col in zip(*M)]', 'M = [[1, 2], [3, 4]]', 'print(T)'], correct_answer: ['M = [[1, 2], [3, 4]]', 'T = [list(col) for col in zip(*M)]', 'print(T)'], explanation: 'Define `M`, transpose via `zip(*M)`, then print.' }
      ],
      fixes: [
        { prompt: 'Fix `matvec(M, v)` so it raises `ValueError` when `len(M[0]) != len(v)`.', starter_code: 'def matvec(M: list, v: list) -> list:\n    return [sum(a * b for a, b in zip(row, v)) for row in M]\n', solution_code: 'def matvec(M: list, v: list) -> list:\n    if M and len(M[0]) != len(v):\n        raise ValueError("Incompatible dimensions")\n    return [sum(a * b for a, b in zip(row, v)) for row in M]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'try:\n    matvec([[1, 2]], [1])\n    assert False\nexcept ValueError:\n    assert matvec([[1, 2], [3, 4]], [1, 1]) == [3, 7]', description: 'Check matrix-vector shape' }], explanation: 'Validate `len(M[0]) == len(v)` before computing row dot products.' },
        { prompt: 'Fix `identity_matrix(n)` so each row is an independent list rather than aliased references.', starter_code: 'def identity_matrix(n: int) -> list:\n    row = [0] * n\n    mat = [row] * n\n    for i in range(n): mat[i][i] = 1\n    return mat\n', solution_code: 'def identity_matrix(n: int) -> list:\n    return [[1 if i == j else 0 for j in range(n)] for i in range(n)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert identity_matrix(3) == [[1, 0, 0], [0, 1, 0], [0, 0, 1]]', description: 'Avoid row aliasing' }], explanation: '`[row] * n` aliases the same list `n` times; build distinct rows via comprehension.' }
      ],
      writes: [
        { prompt: 'Write `matmul(A: list[list], B: list[list]) -> list[list]` multiplying two compatible 2D matrices.', starter_code: 'def matmul(A: list, B: list) -> list:\n    pass\n', solution_code: 'def matmul(A: list, B: list) -> list:\n    if len(A[0]) != len(B):\n        raise ValueError("Incompatible shapes")\n    B_T = [list(col) for col in zip(*B)]\n    return [[sum(x * y for x, y in zip(row, col)) for col in B_T] for row in A]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert matmul([[1, 2], [3, 4]], [[5, 6], [7, 8]]) == [[19, 22], [43, 50]]', description: '2D matrix multiplication' }], explanation: 'Transpose `B` and compute dot products between rows of `A` and columns of `B`.' },
        { prompt: 'Write `matrix_trace(M: list[list]) -> float` returning the sum of diagonal elements `M[i][i]`.', starter_code: 'def matrix_trace(M: list) -> float:\n    pass\n', solution_code: 'def matrix_trace(M: list) -> float:\n    return sum(M[i][i] for i in range(len(M)))\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert matrix_trace([[2, 1], [0, 7]]) == 9', description: 'Matrix trace' }], explanation: 'Sum `M[i][i]` for `i` in `range(len(M))`.' },
        { prompt: 'Write `transpose(M: list[list]) -> list[list]`.', starter_code: 'def transpose(M: list) -> list:\n    pass\n', solution_code: 'def transpose(M: list) -> list:\n    return [list(col) for col in zip(*M)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert transpose([[1, 2, 3], [4, 5, 6]]) == [[1, 4], [2, 5], [3, 6]]', description: 'Matrix transpose' }], explanation: 'Use `zip(*M)` to swap rows and columns.' }
      ]
    }
  ),

  makeLesson(47, 'Mathematics for Machine Learning', '47.3', 'Calculus: Derivatives & Gradients', 'calculus_derivatives_gradients', 'ml_calculus', ['47.2'],
    ['Approximate derivatives numerically using finite differences', 'Understand gradients and the chain rule for neural networks', 'Implement gradient descent optimization in Python', 'Tune learning rate to avoid divergence'],
    {
      micro1: {
        content: `### Derivatives & Gradient Descent\n\nA **derivative** \`f'(x)\` measures the instantaneous slope of \`f(x)\`. **Gradient descent** minimizes a loss function \`L(w)\` by stepping opposite to the gradient: \`w = w - lr * grad\`.\n\n\`\`\`python\ndef grad_approx(f, x: float, h: float = 1e-5) -> float:\n    return (f(x + h) - f(x - h)) / (2 * h)\n\nprint(round(grad_approx(lambda x: x ** 2, 3.0), 4))  # 2*3 = 6.0\n\`\`\``,
        explanation: 'Central finite difference `(f(x+h) - f(x-h)) / (2h)` is accurate to O(h^2) and great for gradient checking.',
        mental_model: 'Gradient descent is walking downhill in fog: feel the steepest slope under your feet and step in the opposite direction.'
      },
      micro2: {
        content: `### Learning Rate & Chain Rule\n\nIf the **learning rate** \`lr\` is too large, gradient descent overshoots and diverges; if too small, training crawls.\n\n\`\`\`python\nw = 10.0\nlr = 0.1\nfor _ in range(3):\n    w = w - lr * (2 * w)  # derivative of w^2 is 2w\nprint(round(w, 3))\n\`\`\``,
        explanation: 'The chain rule multiplies local derivatives backward through composite functions—this is backpropagation.',
        mental_model: 'Learning rate is your step size down the loss valley.'
      },
      mcqs: [
        { prompt: 'In gradient descent `w = w - lr * grad`, why do we SUBTRACT `lr * grad`?', options: ['The gradient points uphill (direction of steepest ascent), so subtracting moves downhill', 'Python requires minus for floats', 'Adding would compute the integral', 'To make weights negative'], correct_answer: 'The gradient points uphill (direction of steepest ascent), so subtracting moves downhill', explanation: 'Minimizing loss requires moving opposite to the gradient vector.' },
        { prompt: 'What happens if the learning rate `lr` is set way too high (e.g., `lr = 10.0`)?', options: ['Updates overshoot the minimum and loss oscillates or diverges to NaN', 'The model converges instantly', 'Gradients become zero', 'Training data doubles'], correct_answer: 'Updates overshoot the minimum and loss oscillates or diverges to NaN', explanation: 'Overshooting causes weights to explode.' },
        { prompt: 'Which calculus rule enables backpropagation through nested neural network layers `f(g(x))`?', options: ['Chain Rule', 'Product Rule only', 'Bayes Theorem', 'L\'Hopital\'s Rule'], correct_answer: 'Chain Rule', explanation: 'The chain rule computes `d/dx f(g(x)) = f\'(g(x)) * g\'(x)`.' }
      ],
      preds: [
        { code: 'w = 5.0\nlr = 0.1\nw = w - lr * (2 * w)\nprint(w)', options: ['4.0', '6.0', '4.5', '5.0'], correct_answer: '4.0', explanation: '`5.0 - 0.1 * 10.0 = 4.0`.' },
        { code: 'f = lambda x: x ** 2\nh = 0.001\nprint(round((f(2 + h) - f(2 - h)) / (2 * h), 2))', options: ['4.0', '2.0', '8.0', '0.0'], correct_answer: '4.0', explanation: 'Derivative of `x^2` at `x=2` is `2*2 = 4.0`.' }
      ],
      blanks: [
        { prompt: 'Update weight `w` using gradient `g` and learning rate `lr`:\n`w = w ___ lr * g`', correct_answer: '-', accepted_answers: ['-'], explanation: 'Subtract `lr * g` to descend the loss surface.' },
        { prompt: 'At a local minimum of a smooth function, the gradient equals ___.', correct_answer: '0', accepted_answers: ['0', '0.0', 'zero'], explanation: 'A flat tangent slope means `f\'(x) = 0`.' }
      ],
      orders: [
        { prompt: 'Order the steps of one gradient descent iteration:', options: ['Update parameters: w = w - lr * grad', 'Compute loss L(w)', 'Compute gradient dL/dw'], correct_answer: ['Compute loss L(w)', 'Compute gradient dL/dw', 'Update parameters: w = w - lr * grad'], explanation: 'Forward pass (loss) -> backward pass (gradient) -> optimizer step.' },
        { prompt: 'Order the lines to run 5 gradient descent steps on `L(x) = x^2`:', options: ['for _ in range(5):', '    x -= 0.1 * (2 * x)', 'x = 10.0'], correct_answer: ['x = 10.0', 'for _ in range(5):', '    x -= 0.1 * (2 * x)'], explanation: 'Initialize `x`, loop, and update `x`.' }
      ],
      fixes: [
        { prompt: 'Fix `gd_step(w, grad, lr)` so it descends instead of ascending the loss.', starter_code: 'def gd_step(w: float, grad: float, lr: float) -> float:\n    return w + lr * grad\n', solution_code: 'def gd_step(w: float, grad: float, lr: float) -> float:\n    return w - lr * grad\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert gd_step(10.0, 20.0, 0.1) == 8.0', description: 'Descend by subtracting lr * grad' }], explanation: 'Subtract `lr * grad` to minimize loss.' },
        { prompt: 'Fix `numerical_grad(f, x, h=1e-5)` so it divides by `2 * h` for the central difference.', starter_code: 'def numerical_grad(f, x: float, h: float = 1e-5) -> float:\n    return (f(x + h) - f(x - h)) / h\n', solution_code: 'def numerical_grad(f, x: float, h: float = 1e-5) -> float:\n    return (f(x + h) - f(x - h)) / (2 * h)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert round(numerical_grad(lambda x: x**2, 3.0), 4) == 6.0', description: 'Divide by 2*h' }], explanation: 'The interval from `x - h` to `x + h` has width `2 * h`.' }
      ],
      writes: [
        { prompt: 'Write `minimize_quadratic(start_x: float, lr: float, steps: int) -> float` minimizing `f(x) = (x - 3)^2` (whose derivative is `2*(x - 3)`) using gradient descent.', starter_code: 'def minimize_quadratic(start_x: float, lr: float, steps: int) -> float:\n    pass\n', solution_code: 'def minimize_quadratic(start_x: float, lr: float, steps: int) -> float:\n    x = start_x\n    for _ in range(steps):\n        grad = 2 * (x - 3)\n        x -= lr * grad\n    return round(x, 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert abs(minimize_quadratic(0.0, 0.1, 50) - 3.0) < 0.01', description: 'Converge to minimum x=3' }], explanation: 'Iteratively apply `x -= lr * 2 * (x - 3)`.' },
        { prompt: 'Write `clip_gradient(grad: list[float], max_norm: float) -> list[float]` scaling `grad` down if its L2 norm exceeds `max_norm`.', starter_code: 'def clip_gradient(grad: list, max_norm: float) -> list:\n    pass\n', solution_code: 'def clip_gradient(grad: list, max_norm: float) -> list:\n    norm = sum(g * g for g in grad) ** 0.5\n    if norm > max_norm and norm > 0:\n        scale = max_norm / norm\n        return [round(g * scale, 4) for g in grad]\n    return list(grad)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert clip_gradient([6.0, 8.0], 5.0) == [3.0, 4.0] and clip_gradient([1.0, 1.0], 5.0) == [1.0, 1.0]', description: 'Gradient norm clipping' }], explanation: 'When `norm > max_norm`, multiply each component by `max_norm / norm`.' },
        { prompt: 'Write `chain_rule_2(x: float) -> float` returning the derivative of `(2*x + 1)^3` at `x` (`3 * (2*x + 1)^2 * 2`).', starter_code: 'def chain_rule_2(x: float) -> float:\n    pass\n', solution_code: 'def chain_rule_2(x: float) -> float:\n    return 6 * ((2 * x + 1) ** 2)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert chain_rule_2(1.0) == 54', description: 'Chain rule derivative' }], explanation: 'Outer derivative `3u^2` times inner derivative `2` gives `6*(2x+1)^2`.' }
      ]
    }
  ),

  makeLesson(47, 'Mathematics for Machine Learning', '47.4', 'Probability & Bayes Theorem', 'probability_bayes_theorem', 'ml_probability', ['47.3'],
    ['Compute conditional probability and apply Bayes Theorem', 'Distinguish prior, likelihood, and posterior probabilities', 'Understand independence vs conditional dependence', 'Implement a Naive Bayes / Bayesian update helper'],
    {
      micro1: {
        content: `### Bayes' Theorem\n\nBayes' Theorem updates our belief (prior \`P(H)\`) after observing evidence \`E\`:\n\n\`P(H | E) = (P(E | H) * P(H)) / P(E)\`\n\n\`\`\`python\ndef bayes(p_h: float, p_e_given_h: float, p_e: float) -> float:\n    return (p_e_given_h * p_h) / p_e\n\nprint(round(bayes(0.01, 0.9, 0.05), 2))  # 0.18\n\`\`\``,
        explanation: 'Even with a 90% accurate test, a rare condition (`P(H) = 0.01`) yields only 18% posterior probability!',
        mental_model: 'Posterior = (Likelihood × Prior) / Evidence. Rare base rates dominate.'
      },
      micro2: {
        content: `### Probability Distributions & Softmax\n\nA valid discrete probability distribution has non-negative entries summing to \`1.0\`. **Softmax** converts arbitrary model scores (logits) into a valid probability distribution.\n\n\`\`\`python\nimport math\nlogits = [1.0, 2.0, 3.0]\nexps = [math.exp(x) for x in logits]\nprobs = [round(e / sum(exps), 3) for e in exps]\nprint(probs, round(sum(probs), 2))\n\`\`\``,
        explanation: 'Softmax amplifies larger logits exponentially while ensuring outputs sum to 1.',
        mental_model: 'Softmax turns raw model scores into calibrated class probabilities.'
      },
      mcqs: [
        { prompt: 'In Bayes\' Theorem `P(A|B) = P(B|A)*P(A) / P(B)`, what is `P(A)` called?', options: ['Prior probability', 'Posterior probability', 'Likelihood', 'Marginal error'], correct_answer: 'Prior probability', explanation: '`P(A)` is the initial belief before observing evidence `B`.' },
        { prompt: 'If events A and B are independent, what is `P(A and B)`?', options: ['P(A) * P(B)', 'P(A) + P(B)', 'P(A) / P(B)', '1 - P(A)'], correct_answer: 'P(A) * P(B)', explanation: 'Independent events multiply.' },
        { prompt: 'What must be true of every valid discrete probability distribution `p`?', options: ['Every `p_i >= 0` and `sum(p) == 1.0`', 'Values can be negative', 'Sum equals 100', 'All values equal 0.5'], correct_answer: 'Every `p_i >= 0` and `sum(p) == 1.0`', explanation: 'Probabilities are non-negative and total 1.' }
      ],
      preds: [
        { code: 'p_rain = 0.2\np_sprinkler_given_rain = 0.1\nprint(round(p_rain * p_sprinkler_given_rain, 2))', options: ['0.02', '0.3', '0.1', '0.5'], correct_answer: '0.02', explanation: 'Joint probability `P(A, B) = P(B|A) * P(A) = 0.02`.' },
        { code: 'probs = [0.1, 0.7, 0.2]\nprint(probs.index(max(probs)))', options: ['1', '0', '2', '0.7'], correct_answer: '1', explanation: '`argmax` of `[0.1, 0.7, 0.2]` is index `1`.' }
      ],
      blanks: [
        { prompt: 'In Bayes\' rule, `P(H | E)` is the ___ probability.', correct_answer: 'posterior', accepted_answers: ['posterior'], explanation: 'The updated probability after seeing evidence `E` is the posterior.' },
        { prompt: 'The complement rule states `P(not A) = 1 - ___`.', correct_answer: 'P(A)', accepted_answers: ['P(A)', 'p_a'], explanation: 'An event and its complement sum to 1.' }
      ],
      orders: [
        { prompt: 'Order the steps to compute posterior `P(Disease | Positive)`:', options: ['Divide by total P(Positive)', 'Multiply P(Positive | Disease) * P(Disease)', 'Compute P(Positive) using law of total probability'], correct_answer: ['Compute P(Positive) using law of total probability', 'Multiply P(Positive | Disease) * P(Disease)', 'Divide by total P(Positive)'], explanation: 'Compute marginal evidence, multiply likelihood by prior, then normalize.' },
        { prompt: 'Order the lines to compute softmax probabilities:', options: ['exps = [math.exp(z) for z in logits]', 'probs = [e / sum(exps) for e in exps]', 'import math'], correct_answer: ['import math', 'exps = [math.exp(z) for z in logits]', 'probs = [e / sum(exps) for e in exps]'], explanation: 'Import `math`, exponentiate logits, then normalize.' }
      ],
      fixes: [
        { prompt: 'Fix `softmax(logits)` by subtracting `max(logits)` before `math.exp` to prevent numeric overflow.', starter_code: 'import math\ndef softmax(logits: list) -> list:\n    exps = [math.exp(x) for x in logits]\n    s = sum(exps)\n    return [round(e / s, 4) for e in exps]\n', solution_code: 'import math\ndef softmax(logits: list) -> list:\n    m = max(logits)\n    exps = [math.exp(x - m) for x in logits]\n    s = sum(exps)\n    return [round(e / s, 4) for e in exps]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert softmax([1000.0, 1000.0]) == [0.5, 0.5]', description: 'Numerically stable softmax' }], explanation: 'Subtracting `max(logits)` keeps exponents <= 0 without changing the output.' },
        { prompt: 'Fix `bayes_posterior(prior, likelihood, false_pos_rate)` using total probability `P(E) = P(E|H)*P(H) + P(E|~H)*(1-P(H))`.', starter_code: 'def bayes_posterior(prior: float, likelihood: float, false_pos_rate: float) -> float:\n    return likelihood * prior\n', solution_code: 'def bayes_posterior(prior: float, likelihood: float, false_pos_rate: float) -> float:\n    evidence = likelihood * prior + false_pos_rate * (1.0 - prior)\n    if evidence == 0: return 0.0\n    return round((likelihood * prior) / evidence, 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert bayes_posterior(0.01, 0.99, 0.05) == 0.1667', description: 'Full Bayes update with total probability' }], explanation: 'Divide by the total marginal probability of the evidence.' }
      ],
      writes: [
        { prompt: 'Write `entropy(probs: list[float]) -> float` computing Shannon entropy `-sum(p * log2(p) for p in probs if p > 0)` rounded to 4 decimals.', starter_code: 'import math\n\ndef entropy(probs: list) -> float:\n    pass\n', solution_code: 'import math\n\ndef entropy(probs: list) -> float:\n    return round(-sum(p * math.log2(p) for p in probs if p > 0), 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert entropy([0.5, 0.5]) == 1.0 and entropy([1.0, 0.0]) == 0.0', description: 'Shannon entropy' }], explanation: 'Skip `p == 0` terms since `0 * log2(0) = 0` in the limit.' },
        { prompt: 'Write `expected_value(outcomes: list[float], probs: list[float]) -> float`.', starter_code: 'def expected_value(outcomes: list, probs: list) -> float:\n    pass\n', solution_code: 'def expected_value(outcomes: list, probs: list) -> float:\n    return round(sum(x * p for x, p in zip(outcomes, probs)), 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert expected_value([10, 20], [0.3, 0.7]) == 17.0', description: 'Discrete expected value' }], explanation: 'Sum `outcome * probability` across all outcomes.' },
        { prompt: 'Write `is_valid_distribution(probs: list[float]) -> bool` checking all `p >= 0` and `abs(sum(probs) - 1.0) < 1e-6`.', starter_code: 'def is_valid_distribution(probs: list) -> bool:\n    pass\n', solution_code: 'def is_valid_distribution(probs: list) -> bool:\n    return len(probs) > 0 and all(p >= 0 for p in probs) and abs(sum(probs) - 1.0) < 1e-6\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert is_valid_distribution([0.2, 0.8]) is True and is_valid_distribution([-0.1, 1.1]) is False', description: 'Validate probability distribution' }], explanation: 'Verify non-negativity and unit sum within floating-point tolerance.' }
      ]
    }
  ),

  makeLesson(47, 'Mathematics for Machine Learning', '47.5', 'Statistics & Hypothesis Testing', 'statistics_hypothesis_testing', 'ml_statistics', ['47.4'],
    ['Formulate null (H0) and alternative (H1) hypotheses', 'Interpret p-values and alpha significance levels', 'Compute z-scores and confidence intervals', 'Run A/B test conversion comparisons in Python'],
    {
      micro1: {
        content: `### Hypothesis Testing & p-values\n\nIn an A/B test, **H0 (Null Hypothesis)** assumes no difference between Control and Variant. A **p-value < alpha** (typically \`0.05\`) indicates the observed difference is unlikely due to random chance.\n\n\`\`\`python\ndef is_significant(p_value: float, alpha: float = 0.05) -> bool:\n    return p_value < alpha\n\nprint(is_significant(0.023))\n\`\`\``,
        explanation: 'Statistical significance does not automatically imply practical business significance—always check effect size too.',
        mental_model: 'p-value is the probability of seeing data at least this extreme *if* the null hypothesis were true.'
      },
      micro2: {
        content: `### Standard Error & 95% Confidence Intervals\n\nThe **Standard Error (SE)** of a mean shrinks with \`sqrt(n)\`: \`SE = std / sqrt(n)\`. A 95% confidence interval is approximately \`mean ± 1.96 * SE\`.\n\n\`\`\`python\nmean, std, n = 50.0, 10.0, 100\nse = std / (n ** 0.5)\nprint((mean - 1.96 * se, mean + 1.96 * se))\n\`\`\``,
        explanation: 'Quadrupling sample size `n` halves the confidence interval width.',
        mental_model: 'Larger sample sizes shrink uncertainty at a `1 / sqrt(n)` rate.'
      },
      mcqs: [
        { prompt: 'If `p_value = 0.012` and `alpha = 0.05`, what is the standard decision?', options: ['Reject the null hypothesis H0', 'Accept H0 as proven true', 'Increase p-value', 'Delete the sample'], correct_answer: 'Reject the null hypothesis H0', explanation: 'When `p < alpha`, we reject `H0` in favor of the alternative hypothesis.' },
        { prompt: 'How does increasing sample size `n` from 100 to 400 affect the Standard Error?', options: ['It halves the Standard Error', 'It doubles the Standard Error', 'It has no effect', 'It quadruples the Standard Error'], correct_answer: 'It halves the Standard Error', explanation: '`SE = std / sqrt(n)`, and `sqrt(400) = 2 * sqrt(100)`.' },
        { prompt: 'What is a Type I error (false positive)?', options: ['Rejecting a true null hypothesis H0', 'Failing to reject a false H0', 'Having missing values', 'Using median instead of mean'], correct_answer: 'Rejecting a true null hypothesis H0', explanation: 'Type I error rate is bounded by `alpha` (e.g., 5%).' }
      ],
      preds: [
        { code: 'std, n = 20.0, 100\nprint(std / (n ** 0.5))', options: ['2.0', '0.2', '20.0', '10.0'], correct_answer: '2.0', explanation: '`20 / sqrt(100) = 20 / 10 = 2.0`.' },
        { code: 'p_vals = [0.004, 0.12, 0.049]\nprint(sum(1 for p in p_vals if p < 0.05))', options: ['2', '1', '3', '0'], correct_answer: '2', explanation: '`0.004` and `0.049` are `< 0.05`.' }
      ],
      blanks: [
        { prompt: 'In hypothesis testing, the baseline "no effect" assumption is the ___ hypothesis (H0).', correct_answer: 'null', accepted_answers: ['null'], explanation: 'H0 is the null hypothesis.' },
        { prompt: 'A 95% confidence interval uses critical z-value `___` * SE.', correct_answer: '1.96', accepted_answers: ['1.96'], explanation: '95% of a standard normal distribution lies within `±1.96` standard deviations.' }
      ],
      orders: [
        { prompt: 'Order the steps of an A/B hypothesis test:', options: ['Compare p-value against alpha (0.05)', 'State H0 and H1', 'Collect randomized sample data & compute test statistic'], correct_answer: ['State H0 and H1', 'Collect randomized sample data & compute test statistic', 'Compare p-value against alpha (0.05)'], explanation: 'Define hypotheses -> collect & test -> decide.' },
        { prompt: 'Order the lines to compute a 95% confidence interval:', options: ['se = std / (n ** 0.5)', 'ci = (mean - 1.96 * se, mean + 1.96 * se)', 'print(ci)'], correct_answer: ['se = std / (n ** 0.5)', 'ci = (mean - 1.96 * se, mean + 1.96 * se)', 'print(ci)'], explanation: 'Compute SE before building the interval.' }
      ],
      fixes: [
        { prompt: 'Fix `standard_error(std, n)` so it divides by `sqrt(n)` instead of `n`.', starter_code: 'def standard_error(std: float, n: int) -> float:\n    return std / n\n', solution_code: 'def standard_error(std: float, n: int) -> float:\n    if n <= 0: raise ValueError("n must be > 0")\n    return round(std / (n ** 0.5), 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert standard_error(10.0, 25) == 2.0', description: 'Use sqrt(n)' }], explanation: 'Standard error is `std / sqrt(n)`.' },
        { prompt: 'Fix `relative_lift(control_rate, variant_rate)` so it returns the fractional lift `(variant - control) / control`.', starter_code: 'def relative_lift(control_rate: float, variant_rate: float) -> float:\n    return variant_rate - control_rate\n', solution_code: 'def relative_lift(control_rate: float, variant_rate: float) -> float:\n    if control_rate == 0: raise ValueError("Zero baseline")\n    return round((variant_rate - control_rate) / control_rate, 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert relative_lift(0.10, 0.12) == 0.2', description: 'Compute relative lift' }], explanation: 'Divide absolute difference by `control_rate`.' }
      ],
      writes: [
        { prompt: 'Write `confidence_interval_95(mean: float, std: float, n: int) -> tuple[float, float]` rounded to 2 decimals.', starter_code: 'def confidence_interval_95(mean: float, std: float, n: int) -> tuple:\n    pass\n', solution_code: 'def confidence_interval_95(mean: float, std: float, n: int) -> tuple:\n    margin = 1.96 * (std / (n ** 0.5))\n    return (round(mean - margin, 2), round(mean + margin, 2))\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert confidence_interval_95(100.0, 10.0, 100) == (98.04, 101.96)', description: '95% CI calculation' }], explanation: 'Compute `margin = 1.96 * std / sqrt(n)` and return `(mean - margin, mean + margin)`.' },
        { prompt: 'Write `z_test_proportions(c_conv: int, c_n: int, v_conv: int, v_n: int) -> float` returning the two-proportion z-statistic rounded to 4 decimals.', starter_code: 'def z_test_proportions(c_conv: int, c_n: int, v_conv: int, v_n: int) -> float:\n    pass\n', solution_code: 'def z_test_proportions(c_conv: int, c_n: int, v_conv: int, v_n: int) -> float:\n    p1, p2 = c_conv / c_n, v_conv / v_n\n    p_pool = (c_conv + v_conv) / (c_n + v_n)\n    se = (p_pool * (1 - p_pool) * (1 / c_n + 1 / v_n)) ** 0.5\n    if se == 0: return 0.0\n    return round((p2 - p1) / se, 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert z_test_proportions(100, 1000, 130, 1000) > 2.0', description: 'Two-proportion z-test' }], explanation: 'Use pooled proportion `p_pool` to compute standard error.' },
        { prompt: 'Write `bonferroni_alpha(alpha: float, num_tests: int) -> float` adjusting alpha for multiple comparisons.', starter_code: 'def bonferroni_alpha(alpha: float, num_tests: int) -> float:\n    pass\n', solution_code: 'def bonferroni_alpha(alpha: float, num_tests: int) -> float:\n    return round(alpha / num_tests, 6)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert bonferroni_alpha(0.05, 5) == 0.01', description: 'Bonferroni correction' }], explanation: 'Divide `alpha` by the number of simultaneous hypothesis tests.' }
      ]
    }
  ),

  // =========================================================================
  // UNIT 48: Machine Learning with Scikit-Learn (Stage K Part 2)
  // =========================================================================
  makeLesson(48, 'Machine Learning with Scikit-Learn', '48.1', 'Supervised Learning & Train/Test Split', 'supervised_learning_split', 'ml_supervised', ['47.5'],
    ['Distinguish regression, classification, and unsupervised clustering', 'Split data into train/validation/test sets without leakage', 'Understand overfitting vs underfitting (bias-variance)', 'Implement deterministic train/test splitting in Python'],
    {
      micro1: {
        content: `### Train / Validation / Test Splits\n\nNever evaluate a model on the same data it trained on! Split data into **Train** (fit parameters), **Validation** (tune hyperparameters), and **Test** (final unbiased check).\n\n\`\`\`python\ndef split_data(X: list, y: list, test_ratio: float = 0.2):\n    cut = int(len(X) * (1 - test_ratio))\n    return X[:cut], X[cut:], y[:cut], y[cut:]\n\nprint(split_data([1,2,3,4,5], [0,0,1,1,1]))\n\`\`\``,
        explanation: 'A held-out test set measures generalization to unseen data.',
        mental_model: 'Training on test data is like memorizing the exam answer key—you get 100% in practice and fail in production.'
      },
      micro2: {
        content: `### Overfitting vs Underfitting\n\n- **Underfitting (High Bias)**: model is too simple; high train AND test error.\n- **Overfitting (High Variance)**: model memorizes training noise; low train error, high test error.\n\n\`\`\`python\ndef diagnose_fit(train_acc: float, val_acc: float) -> str:\n    if train_acc < 0.7: return "underfitting"\n    if train_acc - val_acc > 0.15: return "overfitting"\n    return "good_fit"\n\`\`\``,
        explanation: 'Comparing train vs validation error immediately tells you whether to add capacity or regularize.',
        mental_model: 'Underfitting = didn\'t study enough; Overfitting = memorized without understanding.'
      },
      mcqs: [
        { prompt: 'A model achieves 99.8% training accuracy and 62.0% validation accuracy. What is happening?', options: ['Overfitting (high variance)', 'Underfitting (high bias)', 'Perfect generalization', 'Data is too clean'], correct_answer: 'Overfitting (high variance)', explanation: 'A huge gap between train and validation accuracy signals overfitting.' },
        { prompt: 'Which Scikit-Learn function partitions features and labels into training and testing subsets?', options: ['train_test_split', 'fit_transform', 'cross_val_score', 'StandardScaler'], correct_answer: 'train_test_split', explanation: '`sklearn.model_selection.train_test_split` splits arrays into train and test subsets.' },
        { prompt: 'When should `StandardScaler.fit()` be called?', options: ['ONLY on the training set, then `.transform()` on validation/test sets', 'On the combined dataset before splitting', 'Only on the test set', 'Never'], correct_answer: 'ONLY on the training set, then `.transform()` on validation/test sets', explanation: 'Fitting a scaler on test data leaks test statistics into training.' }
      ],
      preds: [
        { code: 'n = 100\ntrain_n = int(n * 0.8)\nprint(train_n, n - train_n)', options: ['80 20', '20 80', '80 100', '79 21'], correct_answer: '80 20', explanation: 'An 80/20 split on 100 samples gives 80 train and 20 test.' },
        { code: 'train_err, val_err = 0.35, 0.36\nprint(train_err > 0.25 and abs(val_err - train_err) < 0.05)', options: ['True', 'False', 'None', 'TypeError'], correct_answer: 'True', explanation: 'High train and validation error together indicate underfitting.' }
      ],
      blanks: [
        { prompt: 'In Scikit-Learn, train a model using `model.___(X_train, y_train)`.', correct_answer: 'fit', accepted_answers: ['fit'], explanation: '`fit()` learns parameters from training data.' },
        { prompt: 'Generate predictions on unseen data with `model.___(X_test)`.', correct_answer: 'predict', accepted_answers: ['predict'], explanation: '`predict()` runs inference using learned parameters.' }
      ],
      orders: [
        { prompt: 'Order the canonical Scikit-Learn workflow:', options: ['preds = model.predict(X_test)', 'X_tr, X_te, y_tr, y_te = train_test_split(X, y)', 'model.fit(X_tr, y_tr)'], correct_answer: ['X_tr, X_te, y_tr, y_te = train_test_split(X, y)', 'model.fit(X_tr, y_tr)', 'preds = model.predict(X_test)'], explanation: 'Split -> fit on train -> predict on test.' },
        { prompt: 'Order the steps to prevent scaling leakage:', options: ['scaler.transform(X_test)', 'scaler.fit(X_train)', 'scaler.transform(X_train)'], correct_answer: ['scaler.fit(X_train)', 'scaler.transform(X_train)', 'scaler.transform(X_test)'], explanation: 'Fit on train only, then transform both.' }
      ],
      fixes: [
        { prompt: 'Fix `train_test_split_list(data, test_size=0.2)` so `test_size` represents the test fraction, not train.', starter_code: 'def train_test_split_list(data: list, test_size: float = 0.2):\n    cut = int(len(data) * test_size)\n    return data[:cut], data[cut:]\n', solution_code: 'def train_test_split_list(data: list, test_size: float = 0.2):\n    cut = int(len(data) * (1.0 - test_size))\n    return data[:cut], data[cut:]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'tr, te = train_test_split_list([1,2,3,4,5,6,7,8,9,10], 0.2); assert len(tr) == 8 and len(te) == 2', description: '80/20 split' }], explanation: 'Multiply by `(1.0 - test_size)` so `tr` gets 80% and `te` gets 20%.' },
        { prompt: 'Fix `accuracy(y_true, y_pred)` so it handles empty lists safely.', starter_code: 'def accuracy(y_true: list, y_pred: list) -> float:\n    return sum(a == b for a, b in zip(y_true, y_pred)) / len(y_true)\n', solution_code: 'def accuracy(y_true: list, y_pred: list) -> float:\n    if not y_true: return 0.0\n    return round(sum(a == b for a, b in zip(y_true, y_pred)) / len(y_true), 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert accuracy([1, 0, 1], [1, 1, 1]) == 0.6667 and accuracy([], []) == 0.0', description: 'Safe accuracy metric' }], explanation: 'Guard empty `y_true` before dividing.' }
      ],
      writes: [
        { prompt: 'Write `diagnose_model(train_acc: float, val_acc: float) -> str` returning `"underfitting"` if `train_acc < 0.70`, `"overfitting"` if `train_acc - val_acc > 0.12`, else `"healthy"`.', starter_code: 'def diagnose_model(train_acc: float, val_acc: float) -> str:\n    pass\n', solution_code: 'def diagnose_model(train_acc: float, val_acc: float) -> str:\n    if train_acc < 0.70:\n        return "underfitting"\n    if train_acc - val_acc > 0.12:\n        return "overfitting"\n    return "healthy"\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert diagnose_model(0.55, 0.50) == "underfitting" and diagnose_model(0.98, 0.72) == "overfitting" and diagnose_model(0.90, 0.87) == "healthy"', description: 'Diagnose bias/variance' }], explanation: 'Check low training performance first, then train-val generalization gap.' },
        { prompt: 'Write `k_fold_indices(n: int, k: int) -> list[tuple[list[int], list[int]]]` returning `(train_indices, val_indices)` for `k` folds.', starter_code: 'def k_fold_indices(n: int, k: int) -> list:\n    pass\n', solution_code: 'def k_fold_indices(n: int, k: int) -> list:\n    folds = []\n    size = n // k\n    for i in range(k):\n        start, end = i * size, (i + 1) * size if i < k - 1 else n\n        val = list(range(start, end))\n        val_set = set(val)\n        train = [idx for idx in range(n) if idx not in val_set]\n        folds.append((train, val))\n    return folds\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'f = k_fold_indices(6, 3); assert f[0] == ([2, 3, 4, 5], [0, 1]) and len(f) == 3', description: 'K-fold split indices' }], explanation: 'Partition `0..n-1` into `k` contiguous validation slices.' },
        { prompt: 'Write `stratified_counts(labels: list, test_ratio: float) -> dict` returning how many test samples each class gets (`round(count * test_ratio)`).', starter_code: 'def stratified_counts(labels: list, test_ratio: float) -> dict:\n    pass\n', solution_code: 'def stratified_counts(labels: list, test_ratio: float) -> dict:\n    counts = {}\n    for lbl in labels:\n        counts[lbl] = counts.get(lbl, 0) + 1\n    return {k: round(v * test_ratio) for k, v in counts.items()}\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert stratified_counts(["a"]*10 + ["b"]*5, 0.2) == {"a": 2, "b": 1}', description: 'Stratified test counts' }], explanation: 'Preserve class proportions when splitting.' }
      ]
    }
  ),

  makeLesson(48, 'Machine Learning with Scikit-Learn', '48.2', 'Linear & Logistic Regression', 'linear_and_logistic_regression', 'ml_regression', ['48.1'],
    ['Implement Linear Regression prediction and MSE loss', 'Understand Logistic Regression and the sigmoid function', 'Apply L2 (Ridge) regularization', 'Build a binary classifier from scratch in Python'],
    {
      micro1: {
        content: `### Linear Regression & MSE\n\nLinear regression predicts continuous values: \`y_hat = w · x + b\`, minimizing **Mean Squared Error (MSE)**: \`mean((y - y_hat)^2)\`.\n\n\`\`\`python\ndef mse(y_true: list[float], y_pred: list[float]) -> float:\n    return sum((a - b) ** 2 for a, b in zip(y_true, y_pred)) / len(y_true)\n\nprint(mse([3.0, 5.0], [2.0, 5.0]))  # 0.5\n\`\`\``,
        explanation: 'Squaring errors penalizes large mistakes heavily and makes the loss smooth for gradient descent.',
        mental_model: 'Linear regression fits the hyperplane that minimizes squared vertical distances.'
      },
      micro2: {
        content: `### Logistic Regression & Sigmoid\n\nDespite its name, **Logistic Regression** is a *classification* algorithm! It passes \`z = w · x + b\` through the **sigmoid** function \`1 / (1 + e^-z)\` to output a probability in \`(0, 1)\`.\n\n\`\`\`python\nimport math\ndef sigmoid(z: float) -> float:\n    return 1.0 / (1.0 + math.exp(-z))\n\nprint(round(sigmoid(0.0), 2))  # 0.5\n\`\`\``,
        explanation: 'Values `>= 0.5` classify as `1`, and `< 0.5` classify as `0`.',
        mental_model: 'Logistic regression = linear score + S-shaped sigmoid squashing into `[0, 1]`.'
      },
      mcqs: [
        { prompt: 'What task is **Logistic Regression** used for?', options: ['Classification (predicting discrete class probabilities)', 'Unsupervised clustering', 'Dimensionality reduction', 'Sorting arrays'], correct_answer: 'Classification (predicting discrete class probabilities)', explanation: 'Logistic regression outputs probabilities via sigmoid/softmax for classification.' },
        { prompt: 'What is `sigmoid(0.0)`?', options: ['0.5', '0.0', '1.0', '-1.0'], correct_answer: '0.5', explanation: '`1 / (1 + e^0) = 1 / 2 = 0.5`.' },
        { prompt: 'What does L2 (Ridge) regularization add to the loss function?', options: ['`alpha * sum(w_i^2)` to penalize large weights and reduce overfitting', 'Extra training rows', 'More layers', 'Random noise to labels'], correct_answer: '`alpha * sum(w_i^2)` to penalize large weights and reduce overfitting', explanation: 'L2 regularization shrinks weights smoothly toward zero.' }
      ],
      preds: [
        { code: 'w, b = 2.0, 1.0\nprint([w * x + b for x in [0, 1, 2]])', options: ['[1.0, 3.0, 5.0]', '[0.0, 2.0, 4.0]', '[1.0, 2.0, 3.0]', '[2.0, 3.0, 4.0]'], correct_answer: '[1.0, 3.0, 5.0]', explanation: 'Evaluating `2*x + 1` at `0, 1, 2` gives `1.0, 3.0, 5.0`.' },
        { code: 'probs = [0.2, 0.51, 0.85, 0.49]\nprint([1 if p >= 0.5 else 0 for p in probs])', options: ['[0, 1, 1, 0]', '[0, 0, 1, 0]', '[1, 1, 1, 0]', '[0, 1, 1, 1]'], correct_answer: '[0, 1, 1, 0]', explanation: 'Thresholding at `0.5` maps `0.51` and `0.85` to `1`.' }
      ],
      blanks: [
        { prompt: 'The sigmoid activation maps any real number into the range ___.', correct_answer: '(0, 1)', accepted_answers: ['(0, 1)', '0 to 1', '[0, 1]'], explanation: 'Sigmoid outputs strictly between 0 and 1.' },
        { prompt: 'Mean Squared Error computes the average of `(y_true - y_pred) ___ 2`.', correct_answer: '**', accepted_answers: ['**'], explanation: 'Python exponentiation uses `**`.' }
      ],
      orders: [
        { prompt: 'Order the steps of Logistic Regression inference:', options: ['Threshold probability at 0.5 for class label', 'Compute linear logit z = w · x + b', 'Apply sigmoid(z) to get probability'], correct_answer: ['Compute linear logit z = w · x + b', 'Apply sigmoid(z) to get probability', 'Threshold probability at 0.5 for class label'], explanation: 'Linear combination -> sigmoid -> decision threshold.' },
        { prompt: 'Order the lines to compute MSE:', options: ['err = [(a - b) ** 2 for a, b in zip(y, yhat)]', 'print(sum(err) / len(y))'], correct_answer: ['err = [(a - b) ** 2 for a, b in zip(y, yhat)]', 'print(sum(err) / len(y))'], explanation: 'Compute squared errors, then average.' }
      ],
      fixes: [
        { prompt: 'Fix `binary_cross_entropy(y, p)` by clamping `p` away from `0` and `1` so `math.log` never raises `ValueError`.', starter_code: 'import math\ndef binary_cross_entropy(y: int, p: float) -> float:\n    return -(y * math.log(p) + (1 - y) * math.log(1 - p))\n', solution_code: 'import math\ndef binary_cross_entropy(y: int, p: float) -> float:\n    p = min(1.0 - 1e-15, max(1e-15, p))\n    return round(-(y * math.log(p) + (1 - y) * math.log(1 - p)), 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert binary_cross_entropy(1, 1.0) == 0.0 and binary_cross_entropy(1, 0.5) == 0.6931', description: 'Safe log loss' }], explanation: 'Clamp `p` to `[1e-15, 1 - 1e-15]` before `math.log`.' },
        { prompt: 'Fix `mae(y_true, y_pred)` so it averages absolute errors instead of signed errors.', starter_code: 'def mae(y_true: list, y_pred: list) -> float:\n    return sum(a - b for a, b in zip(y_true, y_pred)) / len(y_true)\n', solution_code: 'def mae(y_true: list, y_pred: list) -> float:\n    return sum(abs(a - b) for a, b in zip(y_true, y_pred)) / len(y_true)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert mae([2, 4], [4, 2]) == 2.0', description: 'Mean Absolute Error' }], explanation: 'Wrap `(a - b)` in `abs(...)` so opposite errors do not cancel out.' }
      ],
      writes: [
        { prompt: 'Write `predict_linear(X: list[list[float]], weights: list[float], bias: float) -> list[float]`.', starter_code: 'def predict_linear(X: list, weights: list, bias: float) -> list:\n    pass\n', solution_code: 'def predict_linear(X: list, weights: list, bias: float) -> list:\n    return [round(sum(w * xi for w, xi in zip(weights, row)) + bias, 4) for row in X]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert predict_linear([[1, 2], [3, 0]], [2, 1], 0.5) == [4.5, 6.5]', description: 'Batch linear prediction' }], explanation: 'Compute `dot(weights, row) + bias` for each sample.' },
        { prompt: 'Write `fit_linear_1d_step(xs: list[float], ys: list[float], w: float, b: float, lr: float) -> tuple[float, float]` performing one gradient descent step for MSE.', starter_code: 'def fit_linear_1d_step(xs: list, ys: list, w: float, b: float, lr: float) -> tuple:\n    pass\n', solution_code: 'def fit_linear_1d_step(xs: list, ys: list, w: float, b: float, lr: float) -> tuple:\n    n = len(xs)\n    dw = sum(-2 * x * (y - (w * x + b)) for x, y in zip(xs, ys)) / n\n    db = sum(-2 * (y - (w * x + b)) for x, y in zip(xs, ys)) / n\n    return (round(w - lr * dw, 4), round(b - lr * db, 4))\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'w1, b1 = fit_linear_1d_step([1, 2], [2, 4], 0.0, 0.0, 0.1); assert w1 > 0 and b1 > 0', description: '1D linear regression GD step' }], explanation: 'Compute partial derivatives of MSE with respect to `w` and `b`.' },
        { prompt: 'Write `r2_score(y_true: list[float], y_pred: list[float]) -> float` computing `1 - SS_res / SS_tot`.', starter_code: 'def r2_score(y_true: list, y_pred: list) -> float:\n    pass\n', solution_code: 'def r2_score(y_true: list, y_pred: list) -> float:\n    mean_y = sum(y_true) / len(y_true)\n    ss_res = sum((a - b) ** 2 for a, b in zip(y_true, y_pred))\n    ss_tot = sum((a - mean_y) ** 2 for a in y_true)\n    if ss_tot == 0: return 1.0 if ss_res == 0 else 0.0\n    return round(1.0 - ss_res / ss_tot, 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert r2_score([1, 2, 3], [1, 2, 3]) == 1.0', description: 'Coefficient of determination R^2' }], explanation: 'Compare residual sum of squares against total variance.' }
      ]
    }
  ),

  makeLesson(48, 'Machine Learning with Scikit-Learn', '48.3', 'Decision Trees & Random Forests', 'decision_trees_random_forests', 'ml_trees_ensembles', ['48.2'],
    ['Understand Gini impurity and information gain', 'Control tree depth to prevent overfitting', 'Understand Bagging and Random Forests', 'Compute Gini impurity and majority-vote ensembles in Python'],
    {
      micro1: {
        content: `### Decision Trees & Gini Impurity\n\nDecision trees split data recursively on features that minimize **Gini Impurity**: \`1 - sum(p_i^2)\`. A pure node (all one class) has Gini = \`0.0\`.\n\n\`\`\`python\ndef gini(counts: list[int]) -> float:\n    total = sum(counts)\n    return 1.0 - sum((c / total) ** 2 for c in counts)\n\nprint(gini([5, 0]), gini([5, 5]))  # 0.0 (pure), 0.5 (max impurity)\n\`\`\``,
        explanation: 'Trees are interpretable and handle non-linear boundaries, but deep unpruned trees easily overfit.',
        mental_model: 'Gini impurity measures how often a randomly chosen label would be wrong if guessed by class distribution.'
      },
      micro2: {
        content: `### Random Forests (Ensemble Bagging)\n\nA **Random Forest** trains many decorrelated trees on bootstrap samples + random feature subsets, then averages or majority-votes their predictions—dramatically cutting variance!\n\n\`\`\`python\nfrom collections import Counter\ntree_preds = [1, 0, 1, 1, 0]\nprint(Counter(tree_preds).most_common(1)[0][0])\n\`\`\``,
        explanation: 'Combining many high-variance trees via bagging yields a low-variance ensemble.',
        mental_model: 'Wisdom of the crowd: individual trees may overfit, but their majority vote generalizes.'
      },
      mcqs: [
        { prompt: 'What is the Gini impurity of a node containing 10 positive samples and 0 negative samples?', options: ['0.0', '0.5', '1.0', '10.0'], correct_answer: '0.0', explanation: '`1 - (1.0^2 + 0.0^2) = 0.0` (completely pure).' },
        { prompt: 'How does a Random Forest reduce overfitting compared to a single Decision Tree?', options: ['It trains multiple trees on bootstrap samples with random feature subsets and aggregates predictions', 'It uses a single giant tree', 'It removes all features', 'It forces linear boundaries'], correct_answer: 'It trains multiple trees on bootstrap samples with random feature subsets and aggregates predictions', explanation: 'Bagging + feature subsampling decorrelates trees and reduces variance.' },
        { prompt: 'Which hyperparameter directly limits how deep a Decision Tree can grow?', options: ['max_depth', 'learning_rate', 'n_clusters', 'kernel'], correct_answer: 'max_depth', explanation: 'Capping `max_depth` prevents trees from memorizing individual training rows.' }
      ],
      preds: [
        { code: 'votes = ["cat", "dog", "cat", "cat"]\nprint(max(set(votes), key=votes.count))', options: ['cat', 'dog', '3', 'Error'], correct_answer: 'cat', explanation: '`"cat"` has the highest vote count (3).' },
        { code: 'p = [0.5, 0.5]\nprint(1.0 - sum(x ** 2 for x in p))', options: ['0.5', '0.0', '1.0', '0.25'], correct_answer: '0.5', explanation: '50/50 binary split gives maximum binary Gini impurity `0.5`.' }
      ],
      blanks: [
        { prompt: 'Random Forests use ___ (bootstrap aggregating) across many decision trees.', correct_answer: 'bagging', accepted_answers: ['bagging'], explanation: 'Bagging trains models on random bootstrap samples with replacement.' },
        { prompt: 'A completely pure leaf node has Gini impurity equal to ___.', correct_answer: '0', accepted_answers: ['0', '0.0'], explanation: 'When all samples share one class, impurity is 0.' }
      ],
      orders: [
        { prompt: 'Order the steps to split a Decision Tree node:', options: ['Pick feature & threshold with lowest weighted Gini', 'Evaluate Gini impurity for candidate splits', 'Partition samples into left and right children'], correct_answer: ['Evaluate Gini impurity for candidate splits', 'Pick feature & threshold with lowest weighted Gini', 'Partition samples into left and right children'], explanation: 'Score candidates -> choose best split -> recurse on children.' },
        { prompt: 'Order the lines for ensemble majority voting:', options: ['from collections import Counter', 'winner = Counter(preds).most_common(1)[0][0]', 'print(winner)'], correct_answer: ['from collections import Counter', 'winner = Counter(preds).most_common(1)[0][0]', 'print(winner)'], explanation: 'Import `Counter`, find most common prediction, then print.' }
      ],
      fixes: [
        { prompt: 'Fix `gini_impurity(labels)` so an empty list returns `0.0` instead of `ZeroDivisionError`.', starter_code: 'def gini_impurity(labels: list) -> float:\n    n = len(labels)\n    counts = {x: labels.count(x) for x in set(labels)}\n    return 1.0 - sum((c / n) ** 2 for c in counts.values())\n', solution_code: 'def gini_impurity(labels: list) -> float:\n    if not labels: return 0.0\n    n = len(labels)\n    counts = {x: labels.count(x) for x in set(labels)}\n    return round(1.0 - sum((c / n) ** 2 for c in counts.values()), 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert gini_impurity([]) == 0.0 and gini_impurity([1, 1, 0, 0]) == 0.5', description: 'Handle empty node' }], explanation: 'Return `0.0` when `labels` is empty.' },
        { prompt: 'Fix `ensemble_average(tree_outputs)` so it averages predictions across trees.', starter_code: 'def ensemble_average(tree_outputs: list) -> float:\n    return sum(tree_outputs)\n', solution_code: 'def ensemble_average(tree_outputs: list) -> float:\n    if not tree_outputs: return 0.0\n    return round(sum(tree_outputs) / len(tree_outputs), 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert ensemble_average([10.0, 12.0, 14.0]) == 12.0', description: 'Average regression tree outputs' }], explanation: 'Divide sum by `len(tree_outputs)`.' }
      ],
      writes: [
        { prompt: 'Write `majority_vote(predictions: list)` returning the most frequent label.', starter_code: 'def majority_vote(predictions: list):\n    pass\n', solution_code: 'from collections import Counter\ndef majority_vote(predictions: list):\n    return Counter(predictions).most_common(1)[0][0]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert majority_vote([1, 0, 1, 1]) == 1', description: 'Random forest majority vote' }], explanation: 'Use `Counter(predictions).most_common(1)[0][0]`.' },
        { prompt: 'Write `weighted_gini(left_labels: list, right_labels: list) -> float` computing `(n_L/N)*gini(L) + (n_R/N)*gini(R)` rounded to 4 decimals.', starter_code: 'def weighted_gini(left_labels: list, right_labels: list) -> float:\n    pass\n', solution_code: 'def _gini(lbls):\n    if not lbls: return 0.0\n    n = len(lbls)\n    return 1.0 - sum((lbls.count(c) / n) ** 2 for c in set(lbls))\n\ndef weighted_gini(left_labels: list, right_labels: list) -> float:\n    total = len(left_labels) + len(right_labels)\n    if total == 0: return 0.0\n    return round((len(left_labels) / total) * _gini(left_labels) + (len(right_labels) / total) * _gini(right_labels), 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert weighted_gini([1, 1], [0, 0]) == 0.0', description: 'Weighted child Gini impurity' }], explanation: 'Weight each child\'s Gini impurity by its sample fraction.' },
        { prompt: 'Write `stump_predict(x: float, threshold: float, left_val: int, right_val: int) -> int` returning `left_val` if `x <= threshold` else `right_val`.', starter_code: 'def stump_predict(x: float, threshold: float, left_val: int, right_val: int) -> int:\n    pass\n', solution_code: 'def stump_predict(x: float, threshold: float, left_val: int, right_val: int) -> int:\n    return left_val if x <= threshold else right_val\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert stump_predict(3.0, 5.0, 0, 1) == 0 and stump_predict(7.0, 5.0, 0, 1) == 1', description: 'Decision stump rule' }], explanation: 'Compare `x <= threshold` to route left or right.' }
      ]
    }
  ),

  makeLesson(48, 'Machine Learning with Scikit-Learn', '48.4', 'K-Means Clustering & Unsupervised Learning', 'kmeans_clustering', 'ml_clustering', ['48.3'],
    ['Understand unsupervised learning without labels', 'Trace the K-Means expectation-maximization loop', 'Choose K using the Elbow Method and Silhouette intuition', 'Implement K-Means assignment and centroid update in Python'],
    {
      micro1: {
        content: `### K-Means Clustering\n\nUnsupervised learning discovers structure in unlabeled data. **K-Means** alternates two steps until convergence:\n1. **Assign** each point to its nearest centroid.\n2. **Update** each centroid to the mean of its assigned points.\n\n\`\`\`python\ndef assign_1d(x: float, centroids: list[float]) -> int:\n    return min(range(len(centroids)), key=lambda i: abs(x - centroids[i]))\n\nprint(assign_1d(8.0, [2.0, 10.0]))  # cluster 1\n\`\`\``,
        explanation: 'K-Means requires choosing `K` upfront and works best on spherical, scaled features.',
        mental_model: 'Assign points to nearest center -> move centers to group average -> repeat until centers stop moving.'
      },
      micro2: {
        content: `### Feature Scaling & Elbow Method\n\nBecause K-Means uses Euclidean distance, unscaled features (e.g., \`salary\` in 100,000s vs \`age\` in 10s) dominate distance calculations. Always standardize features before clustering!\n\n\`\`\`python\n# Inertia = sum of squared distances to assigned centroids\ninertia = sum((x - 5.0) ** 2 for x in [4.0, 6.0])\nprint(inertia)\n\`\`\``,
        explanation: 'Plotting inertia vs `K` reveals an "elbow" where adding more clusters yields diminishing returns.',
        mental_model: 'Distance-based algorithms (K-Means, KNN, SVM) always require feature scaling.'
      },
      mcqs: [
        { prompt: 'Why must numeric features be scaled (e.g. `StandardScaler`) before running K-Means?', options: ['Large-scale features dominate Euclidean distance calculations', 'K-Means only accepts integers', 'Unscaled features cause SyntaxError', 'Scaling increases K automatically'], correct_answer: 'Large-scale features dominate Euclidean distance calculations', explanation: 'Without scaling, a feature in `[0, 100000]` swamps a feature in `[0, 1]`.' },
        { prompt: 'What are the two alternating steps of K-Means?', options: ['Assign points to nearest centroid, then recompute centroids as cluster means', 'Sort data, then binary search', 'Compute gradients, then backpropagate', 'Split train/test, then fit'], correct_answer: 'Assign points to nearest centroid, then recompute centroids as cluster means', explanation: 'Assignment and centroid update repeat until convergence.' },
        { prompt: 'What does the Elbow Method plot to help choose `K`?', options: ['Within-cluster inertia (SSE) vs number of clusters K', 'Accuracy vs epoch', 'ROC curve', 'Confusion matrix'], correct_answer: 'Within-cluster inertia (SSE) vs number of clusters K', explanation: 'The elbow marks where inertia stops dropping steeply.' }
      ],
      preds: [
        { code: 'pts = [1.0, 2.0, 9.0, 10.0]\ncentroids = [0.0, 12.0]\nlabels = [0 if abs(p - centroids[0]) < abs(p - centroids[1]) else 1 for p in pts]\nprint(labels)', options: ['[0, 0, 1, 1]', '[0, 1, 0, 1]', '[1, 1, 0, 0]', '[0, 0, 0, 1]'], correct_answer: '[0, 0, 1, 1]', explanation: '1 and 2 are closer to 0; 9 and 10 are closer to 12.' },
        { code: 'cluster_pts = [[2, 4], [4, 6]]\ncentroid = [sum(p[i] for p in cluster_pts)/2 for i in range(2)]\nprint(centroid)', options: ['[3.0, 5.0]', '[6.0, 10.0]', '[2.0, 4.0]', '[4.0, 6.0]'], correct_answer: '[3.0, 5.0]', explanation: 'Mean of `(2,4)` and `(4,6)` is `(3.0, 5.0)`.' }
      ],
      blanks: [
        { prompt: 'K-Means is an ___ learning algorithm because it requires no target labels.', correct_answer: 'unsupervised', accepted_answers: ['unsupervised'], explanation: 'Clustering operates on unlabeled feature vectors `X`.' },
        { prompt: 'Each cluster center in K-Means is called a ___.', correct_answer: 'centroid', accepted_answers: ['centroid'], explanation: 'A centroid is the arithmetic mean of all points in a cluster.' }
      ],
      orders: [
        { prompt: 'Order the K-Means clustering algorithm:', options: ['Recompute each centroid as the mean of its assigned points', 'Initialize K centroids', 'Assign each point to its nearest centroid'], correct_answer: ['Initialize K centroids', 'Assign each point to its nearest centroid', 'Recompute each centroid as the mean of its assigned points'], explanation: 'Initialize -> assign -> update centroids.' },
        { prompt: 'Order the lines to compute 1D cluster inertia:', options: ['inertia = sum((x - c) ** 2 for x in cluster)', 'c = sum(cluster) / len(cluster)', 'print(inertia)'], correct_answer: ['c = sum(cluster) / len(cluster)', 'inertia = sum((x - c) ** 2 for x in cluster)', 'print(inertia)'], explanation: 'Compute centroid `c` before summing squared distances.' }
      ],
      fixes: [
        { prompt: 'Fix `nearest_centroid(point, centroids)` so it computes squared Euclidean distance across all coordinates.', starter_code: 'def nearest_centroid(point: list, centroids: list) -> int:\n    return min(range(len(centroids)), key=lambda i: abs(point[0] - centroids[i][0]))\n', solution_code: 'def nearest_centroid(point: list, centroids: list) -> int:\n    return min(range(len(centroids)), key=lambda i: sum((a - b) ** 2 for a, b in zip(point, centroids[i])))\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert nearest_centroid([0, 10], [[0, 0], [0, 9]]) == 1', description: 'Use all dimensions in distance' }], explanation: 'Sum squared differences across all dimensions, not just index 0.' },
        { prompt: 'Fix `update_centroid(points, fallback)` so an empty cluster returns `fallback` instead of crashing.', starter_code: 'def update_centroid(points: list, fallback: list) -> list:\n    d = len(points[0])\n    return [sum(p[i] for p in points) / len(points) for i in range(d)]\n', solution_code: 'def update_centroid(points: list, fallback: list) -> list:\n    if not points: return list(fallback)\n    d = len(points[0])\n    return [round(sum(p[i] for p in points) / len(points), 4) for i in range(d)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert update_centroid([], [1.0, 2.0]) == [1.0, 2.0] and update_centroid([[0, 0], [2, 4]], [0, 0]) == [1.0, 2.0]', description: 'Handle empty cluster' }], explanation: 'Return `fallback` when `points` is empty.' }
      ],
      writes: [
        { prompt: 'Write `kmeans_step(points: list[list[float]], centroids: list[list[float]]) -> list[list[float]]` performing one assign+update iteration.', starter_code: 'def kmeans_step(points: list, centroids: list) -> list:\n    pass\n', solution_code: 'def kmeans_step(points: list, centroids: list) -> list:\n    k = len(centroids)\n    clusters = [[] for _ in range(k)]\n    for p in points:\n        best = min(range(k), key=lambda i: sum((a - b) ** 2 for a, b in zip(p, centroids[i])))\n        clusters[best].append(p)\n    new_c = []\n    for i, grp in enumerate(clusters):\n        if not grp:\n            new_c.append(list(centroids[i]))\n        else:\n            d = len(grp[0])\n            new_c.append([round(sum(p[j] for p in grp) / len(grp), 4) for j in range(d)])\n    return new_c\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert kmeans_step([[0,0], [2,2], [10,10], [12,12]], [[0,0], [10,10]]) == [[1.0, 1.0], [11.0, 11.0]]', description: 'One K-Means iteration' }], explanation: 'Assign each point to its nearest centroid, then average each cluster.' },
        { prompt: 'Write `cluster_inertia(points: list[list[float]], centroids: list[list[float]]) -> float` summing squared distances from each point to its nearest centroid.', starter_code: 'def cluster_inertia(points: list, centroids: list) -> float:\n    pass\n', solution_code: 'def cluster_inertia(points: list, centroids: list) -> float:\n    total = 0.0\n    for p in points:\n        total += min(sum((a - b) ** 2 for a, b in zip(p, c)) for c in centroids)\n    return round(total, 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert cluster_inertia([[0, 0], [2, 0]], [[1, 0]]) == 2.0', description: 'Compute K-Means inertia' }], explanation: 'Sum the minimum squared distance to any centroid for each point.' },
        { prompt: 'Write `assign_clusters(points: list[list[float]], centroids: list[list[float]]) -> list[int]`.', starter_code: 'def assign_clusters(points: list, centroids: list) -> list:\n    pass\n', solution_code: 'def assign_clusters(points: list, centroids: list) -> list:\n    return [min(range(len(centroids)), key=lambda i: sum((a - b) ** 2 for a, b in zip(p, centroids[i]))) for p in points]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert assign_clusters([[1, 1], [9, 9]], [[0, 0], [10, 10]]) == [0, 1]', description: 'Assign cluster indices' }], explanation: 'Return the index of the closest centroid for each point.' }
      ]
    }
  ),

  makeLesson(48, 'Machine Learning with Scikit-Learn', '48.5', 'Feature Engineering & Pipelines', 'feature_engineering_pipelines', 'ml_feature_engineering', ['48.4'],
    ['Encode categorical features (one-hot encoding)', 'Create interaction and polynomial features', 'Prevent data leakage using Scikit-Learn Pipelines', 'Implement one-hot encoding and feature scaling transformers'],
    {
      micro1: {
        content: `### One-Hot Encoding & Pipelines\n\nML models need numbers, not raw strings like \`"red"\`, \`"green"\`, \`"blue"\`. **One-Hot Encoding** creates binary indicator columns. Wrapping preprocessing + model in a **Pipeline** guarantees zero leakage.\n\n\`\`\`python\ncats = ["red", "blue"]\nvocab = ["blue", "green", "red"]\nfor c in cats:\n    print([1 if c == v else 0 for v in vocab])\n\`\`\``,
        explanation: 'Never integer-encode unordered categories (`red=1, green=2, blue=3`) for linear models—it implies fake ordering!',
        mental_model: 'A Pipeline chains `fit_transform` steps so test data receives the exact same transformations as train data.'
      },
      micro2: {
        content: `### Polynomial & Domain Features\n\nDomain features (e.g., \`price_per_sqft = price / sqft\`, \`hour_of_day\`) often boost model accuracy more than swapping algorithms.\n\n\`\`\`python\ndef add_ratio(rows: list[dict]) -> list[float]:\n    return [round(r["clicks"] / max(1, r["views"]), 3) for r in rows]\n\nprint(add_ratio([{"clicks": 5, "views": 100}]))\n\`\`\``,
        explanation: 'Good features expose relationships that linear or tree models would otherwise struggle to learn.',
        mental_model: 'Feature engineering translates domain expertise into geometry.'
      },
      mcqs: [
        { prompt: 'Why is One-Hot Encoding preferred over Label Encoding (`1, 2, 3`) for nominal categories like `"NYC"`, `"LA"`, `"Chicago"` in Linear Regression?', options: ['Label encoding introduces a false numeric ordering/distance between unrelated cities', 'One-hot uses fewer columns', 'Python cannot store 1, 2, 3', 'Label encoding only works on floats'], correct_answer: 'Label encoding introduces a false numeric ordering/distance between unrelated cities', explanation: 'One-hot encoding treats each category symmetrically.' },
        { prompt: 'What is the key benefit of `sklearn.pipeline.Pipeline`?', options: ['Prevents data leakage by fitting transformers only on training folds during cross-validation', 'Trains models on GPUs automatically', 'Skips feature scaling', 'Deletes missing rows'], correct_answer: 'Prevents data leakage by fitting transformers only on training folds during cross-validation', explanation: 'Pipelines encapsulate preprocessing and estimation into a single atomic object.' },
        { prompt: 'What happens if an unseen category appears in production during `OneHotEncoder(handle_unknown="ignore")`?', options: ['It encodes as an all-zeros vector instead of crashing', 'It raises KeyError', 'It drops the row', 'It retrains the model'], correct_answer: 'It encodes as an all-zeros vector instead of crashing', explanation: '`handle_unknown="ignore"` makes production inference resilient to new categories.' }
      ],
      preds: [
        { code: 'vocab = ["a", "b", "c"]\nval = "b"\nprint([1 if v == val else 0 for v in vocab])', options: ['[0, 1, 0]', '[1, 0, 0]', '[0, 0, 1]', '[1, 1, 1]'], correct_answer: '[0, 1, 0]', explanation: '`"b"` is at index 1, so only index 1 is `1`.' },
        { code: 'x = [2, 3]\nprint([1, x[0], x[1], x[0]*x[1]])', options: ['[1, 2, 3, 6]', '[2, 3, 5, 6]', '[1, 2, 3, 5]', '[2, 3, 6]'], correct_answer: '[1, 2, 3, 6]', explanation: 'Bias `1`, linear terms `2, 3`, and interaction term `2*3 = 6`.' }
      ],
      blanks: [
        { prompt: 'Convert nominal string categories into binary indicator columns using ___-hot encoding.', correct_answer: 'one', accepted_answers: ['one', 'One'], explanation: 'One-hot encoding places a single `1` in the matching category column.' },
        { prompt: 'Chain preprocessing and estimator steps cleanly with Scikit-Learn\'s `___`.', correct_answer: 'Pipeline', accepted_answers: ['Pipeline'], explanation: '`Pipeline([...])` executes transformers and the final estimator sequentially.' }
      ],
      orders: [
        { prompt: 'Order the steps of a feature engineering Pipeline:', options: ['Train classifier', 'Impute missing values', 'Scale numeric features'], correct_answer: ['Impute missing values', 'Scale numeric features', 'Train classifier'], explanation: 'Impute NaNs -> scale numbers -> fit classifier.' },
        { prompt: 'Order the lines to one-hot encode a category:', options: ['vec = [1 if v == cat else 0 for v in vocab]', 'vocab = ["low", "med", "high"]', 'print(vec)'], correct_answer: ['vocab = ["low", "med", "high"]', 'vec = [1 if v == cat else 0 for v in vocab]', 'print(vec)'], explanation: 'Define vocabulary before encoding.' }
      ],
      fixes: [
        { prompt: 'Fix `one_hot(cat, vocab)` so unknown categories return an all-zeros vector instead of crashing.', starter_code: 'def one_hot(cat: str, vocab: list) -> list:\n    vec = [0] * len(vocab)\n    vec[vocab.index(cat)] = 1\n    return vec\n', solution_code: 'def one_hot(cat: str, vocab: list) -> list:\n    return [1 if v == cat else 0 for v in vocab]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert one_hot("unknown", ["a", "b"]) == [0, 0] and one_hot("b", ["a", "b"]) == [0, 1]', description: 'Handle unknown category safely' }], explanation: 'Using comprehension avoids `ValueError` from `vocab.index(cat)`.' },
        { prompt: 'Fix `SafeScaler` so `transform` uses `mean` and `std` learned during `fit`, not test batch stats.', starter_code: 'class SafeScaler:\n    def fit(self, xs):\n        self.mean = sum(xs) / len(xs)\n    def transform(self, xs):\n        m = sum(xs) / len(xs)\n        return [x - m for x in xs]\n', solution_code: 'class SafeScaler:\n    def fit(self, xs):\n        self.mean = sum(xs) / len(xs)\n        return self\n    def transform(self, xs):\n        return [x - self.mean for x in xs]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 's = SafeScaler().fit([10, 20]); assert s.transform([25]) == [10.0]', description: 'Use fitted train mean' }], explanation: 'Subtract `self.mean` fitted on training data.' }
      ],
      writes: [
        { prompt: 'Write `one_hot_batch(items: list[str], vocab: list[str]) -> list[list[int]]`.', starter_code: 'def one_hot_batch(items: list, vocab: list) -> list:\n    pass\n', solution_code: 'def one_hot_batch(items: list, vocab: list) -> list:\n    return [[1 if v == item else 0 for v in vocab] for item in items]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert one_hot_batch(["a", "b"], ["a", "b", "c"]) == [[1, 0, 0], [0, 1, 0]]', description: 'Batch one-hot encoding' }], explanation: 'Encode each item against `vocab`.' },
        { prompt: 'Write `poly_features_2(x1: float, x2: float) -> list[float]` returning `[x1, x2, x1**2, x1*x2, x2**2]`.', starter_code: 'def poly_features_2(x1: float, x2: float) -> list:\n    pass\n', solution_code: 'def poly_features_2(x1: float, x2: float) -> list:\n    return [x1, x2, x1 ** 2, x1 * x2, x2 ** 2]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert poly_features_2(2, 3) == [2, 3, 4, 6, 9]', description: 'Degree-2 polynomial features' }], explanation: 'Include linear, squared, and interaction terms.' },
        { prompt: 'Write `cyclical_hour(hour: int) -> tuple[float, float]` returning `(round(sin(2*pi*hour/24), 4), round(cos(2*pi*hour/24), 4))`.', starter_code: 'import math\n\ndef cyclical_hour(hour: int) -> tuple:\n    pass\n', solution_code: 'import math\n\ndef cyclical_hour(hour: int) -> tuple:\n    angle = 2 * math.pi * hour / 24.0\n    return (round(math.sin(angle), 4), round(math.cos(angle), 4))\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert cyclical_hour(0) == (0.0, 1.0) and cyclical_hour(6) == (1.0, 0.0)', description: 'Cyclical time encoding' }], explanation: 'Map 24-hour clock onto the unit circle so 23:00 is adjacent to 00:00.' }
      ]
    }
  ),

  makeLesson(48, 'Machine Learning with Scikit-Learn', '48.6', 'Model Evaluation & Cross-Validation', 'model_evaluation_cv', 'ml_evaluation', ['48.5'],
    ['Compute confusion matrix (TP, FP, TN, FN)', 'Calculate Precision, Recall, and F1-score', 'Understand ROC-AUC vs Precision-Recall curves', 'Implement classification metrics from scratch'],
    {
      micro1: {
        content: `### Precision, Recall & F1-Score\n\n- **Precision** = \`TP / (TP + FP)\` (when we predict positive, how often are we right?)\n- **Recall** = \`TP / (TP + FN)\` (of all actual positives, how many did we catch?)\n- **F1** = harmonic mean \`2 * P * R / (P + R)\`.\n\n\`\`\`python\ntp, fp, fn = 8, 2, 4\nprec = tp / (tp + fp)\nrec = tp / (tp + fn)\nprint(round(2 * prec * rec / (prec + rec), 3))\n\`\`\``,
        explanation: 'Use Recall for fraud/cancer screening (false negatives are costly); use Precision for spam/recommendations.',
        mental_model: 'Precision = quality of positive predictions; Recall = coverage of actual positives.'
      },
      micro2: {
        content: `### K-Fold Cross-Validation\n\nA single train/test split can be lucky or unlucky. **K-Fold Cross-Validation** averages metrics across \`K\` rotations so every sample serves in validation once.\n\n\`\`\`python\nfold_scores = [0.84, 0.86, 0.85, 0.87, 0.83]\nprint(round(sum(fold_scores) / len(fold_scores), 3))\n\`\`\``,
        explanation: 'Cross-validation gives both mean performance and variance across folds.',
        mental_model: 'K-fold CV is like taking 5 practice exams on different slices of the syllabus.'
      },
      mcqs: [
        { prompt: 'For a medical cancer-screening model, missing a sick patient (False Negative) is catastrophic. Which metric should you prioritize?', options: ['Recall (Sensitivity)', 'Specificity only', 'Training speed', 'Model file size'], correct_answer: 'Recall (Sensitivity)', explanation: 'Recall = `TP / (TP + FN)` directly penalizes False Negatives.' },
        { prompt: 'Why does F1 use the **harmonic** mean instead of the arithmetic mean of Precision and Recall?', options: ['Harmonic mean penalizes extreme imbalance (e.g. Precision=1.0, Recall=0.01 gives F1~0.02)', 'Arithmetic mean is illegal in Python', 'Harmonic mean is always larger', 'It ignores False Positives'], correct_answer: 'Harmonic mean penalizes extreme imbalance (e.g. Precision=1.0, Recall=0.01 gives F1~0.02)', explanation: 'F1 is high only when *both* Precision and Recall are high.' },
        { prompt: 'What does `ROC-AUC = 0.5` signify for a binary classifier?', options: ['Performance equivalent to random guessing', 'Perfect classification', '100% Recall', 'Zero False Positives'], correct_answer: 'Performance equivalent to random guessing', explanation: 'An AUC of 0.5 lies on the random diagonal.' }
      ],
      preds: [
        { code: 'tp, fp = 9, 1\nprint(tp / (tp + fp))', options: ['0.9', '0.1', '1.0', '0.8'], correct_answer: '0.9', explanation: 'Precision is `9 / (9 + 1) = 0.9`.' },
        { code: 'scores = [0.80, 0.84, 0.88]\nprint(round(sum(scores) / len(scores), 2))', options: ['0.84', '0.80', '0.88', '0.85'], correct_answer: '0.84', explanation: 'Average of `[0.80, 0.84, 0.88]` is `0.84`.' }
      ],
      blanks: [
        { prompt: 'Precision is `TP / (TP + ___)`.', correct_answer: 'FP', accepted_answers: ['FP', 'fp'], explanation: 'Denominator of precision is all predicted positives (`TP + FP`).' },
        { prompt: 'Recall is `TP / (TP + ___)`.', correct_answer: 'FN', accepted_answers: ['FN', 'fn'], explanation: 'Denominator of recall is all actual positives (`TP + FN`).' }
      ],
      orders: [
        { prompt: 'Order the steps to compute F1-score from predictions:', options: ['Compute Precision and Recall', 'Count TP, FP, FN', 'Compute 2 * P * R / (P + R)'], correct_answer: ['Count TP, FP, FN', 'Compute Precision and Recall', 'Compute 2 * P * R / (P + R)'], explanation: 'Confusion matrix counts -> P & R -> F1.' },
        { prompt: 'Order the lines to compute confusion matrix counts:', options: ['tp = sum(1 for a, b in zip(yt, yp) if a == 1 and b == 1)', 'fp = sum(1 for a, b in zip(yt, yp) if a == 0 and b == 1)', 'print(tp, fp)'], correct_answer: ['tp = sum(1 for a, b in zip(yt, yp) if a == 1 and b == 1)', 'fp = sum(1 for a, b in zip(yt, yp) if a == 0 and b == 1)', 'print(tp, fp)'], explanation: 'Compute TP and FP, then print.' }
      ],
      fixes: [
        { prompt: 'Fix `f1_score(prec, rec)` so `prec + rec == 0` returns `0.0` instead of `ZeroDivisionError`.', starter_code: 'def f1_score(prec: float, rec: float) -> float:\n    return 2 * prec * rec / (prec + rec)\n', solution_code: 'def f1_score(prec: float, rec: float) -> float:\n    if prec + rec == 0: return 0.0\n    return round(2 * prec * rec / (prec + rec), 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert f1_score(0.0, 0.0) == 0.0 and f1_score(0.8, 0.8) == 0.8', description: 'Safe F1 division' }], explanation: 'Return `0.0` when `prec + rec == 0`.' },
        { prompt: 'Fix `confusion_counts(y_true, y_pred)` so `fp` and `fn` are not swapped.', starter_code: 'def confusion_counts(y_true: list, y_pred: list) -> dict:\n    tp = sum(a == 1 and b == 1 for a, b in zip(y_true, y_pred))\n    tn = sum(a == 0 and b == 0 for a, b in zip(y_true, y_pred))\n    fp = sum(a == 1 and b == 0 for a, b in zip(y_true, y_pred))\n    fn = sum(a == 0 and b == 1 for a, b in zip(y_true, y_pred))\n    return {"tp": tp, "tn": tn, "fp": fp, "fn": fn}\n', solution_code: 'def confusion_counts(y_true: list, y_pred: list) -> dict:\n    tp = sum(a == 1 and b == 1 for a, b in zip(y_true, y_pred))\n    tn = sum(a == 0 and b == 0 for a, b in zip(y_true, y_pred))\n    fp = sum(a == 0 and b == 1 for a, b in zip(y_true, y_pred))\n    fn = sum(a == 1 and b == 0 for a, b in zip(y_true, y_pred))\n    return {"tp": tp, "tn": tn, "fp": fp, "fn": fn}\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert confusion_counts([1, 0], [0, 1]) == {"tp": 0, "tn": 0, "fp": 1, "fn": 1}', description: 'Correct FP and FN' }], explanation: '`fp` is actual `0` predicted `1`; `fn` is actual `1` predicted `0`.' }
      ],
      writes: [
        { prompt: 'Write `classification_report_dict(y_true: list[int], y_pred: list[int]) -> dict` returning `{"precision": ..., "recall": ..., "f1": ...}` rounded to 4 decimals.', starter_code: 'def classification_report_dict(y_true: list, y_pred: list) -> dict:\n    pass\n', solution_code: 'def classification_report_dict(y_true: list, y_pred: list) -> dict:\n    tp = sum(a == 1 and b == 1 for a, b in zip(y_true, y_pred))\n    fp = sum(a == 0 and b == 1 for a, b in zip(y_true, y_pred))\n    fn = sum(a == 1 and b == 0 for a, b in zip(y_true, y_pred))\n    p = tp / (tp + fp) if (tp + fp) > 0 else 0.0\n    r = tp / (tp + fn) if (tp + fn) > 0 else 0.0\n    f1 = (2 * p * r / (p + r)) if (p + r) > 0 else 0.0\n    return {"precision": round(p, 4), "recall": round(r, 4), "f1": round(f1, 4)}\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert classification_report_dict([1, 1, 0, 0], [1, 0, 0, 0]) == {"precision": 1.0, "recall": 0.5, "f1": 0.6667}', description: 'Precision, recall, F1' }], explanation: 'Compute TP, FP, FN, then derive P, R, F1 safely.' },
        { prompt: 'Write `cv_summary(scores: list[float]) -> dict` returning `{"mean": ..., "std": ...}` rounded to 4 decimals.', starter_code: 'def cv_summary(scores: list) -> dict:\n    pass\n', solution_code: 'def cv_summary(scores: list) -> dict:\n    m = sum(scores) / len(scores)\n    s = (sum((x - m) ** 2 for x in scores) / len(scores)) ** 0.5\n    return {"mean": round(m, 4), "std": round(s, 4)}\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert cv_summary([0.8, 0.9, 0.85]) == {"mean": 0.85, "std": 0.0408}', description: 'CV mean and std' }], explanation: 'Compute mean and population standard deviation of fold scores.' },
        { prompt: 'Write `find_best_threshold(y_true: list[int], probs: list[float], thresholds: list[float]) -> float` returning the threshold maximizing accuracy.', starter_code: 'def find_best_threshold(y_true: list, probs: list, thresholds: list) -> float:\n    pass\n', solution_code: 'def find_best_threshold(y_true: list, probs: list, thresholds: list) -> float:\n    def acc(t):\n        return sum((1 if p >= t else 0) == y for y, p in zip(y_true, probs))\n    return max(thresholds, key=acc)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert find_best_threshold([0, 1], [0.2, 0.4], [0.3, 0.5]) == 0.3', description: 'Tune decision threshold' }], explanation: 'Pick the threshold with the highest correct prediction count.' }
      ]
    }
  ),

  makeLesson(48, 'Machine Learning with Scikit-Learn', '48.7', 'Model Serialization & Deployment', 'model_serialization_deployment', 'ml_deployment', ['48.6'],
    ['Serialize and version trained models safely', 'Serve ML predictions behind a REST API endpoint', 'Validate input feature schemas and detect feature drift', 'Implement a lightweight model serving wrapper in Python'],
    {
      micro1: {
        content: `### Serving Models in Production\n\nTrained models are serialized (e.g., \`joblib\` / \`onnx\` / JSON weights) and loaded **once at server startup**—never re-loaded on every HTTP request.\n\n\`\`\`python\nimport json\nmodel_weights = {"w": [0.5, -0.2], "b": 0.1, "version": "v1.0"}\nserialized = json.dumps(model_weights)\nprint(json.loads(serialized)["version"])\n\`\`\``,
        explanation: 'Loading model artifacts once at startup keeps p99 inference latency in single-digit milliseconds.',
        mental_model: 'Separate offline training from online inference: train once, load once, predict millions of times.'
      },
      micro2: {
        content: `### Monitoring Data Drift\n\nIn production, user behavior shifts over time (**data drift**). Tracking incoming feature means vs training means alerts you when it's time to retrain.\n\n\`\`\`python\ndef is_drifted(train_mean: float, live_mean: float, tol: float = 0.2) -> bool:\n    return abs(live_mean - train_mean) > tol\n\nprint(is_drifted(0.5, 0.85))\n\`\`\``,
        explanation: 'Silent accuracy degradation happens when live inputs drift away from the training distribution.',
        mental_model: 'Models rot over time unless monitored for data and concept drift.'
      },
      mcqs: [
        { prompt: 'Why should an ML model be loaded once at API startup rather than inside the `/predict` route function?', options: ['Disk I/O and deserialization on every request destroys latency and throughput', 'FastAPI forbids loading files in routes', 'JSON cannot be read twice', 'It changes model weights'], correct_answer: 'Disk I/O and deserialization on every request destroys latency and throughput', explanation: 'Load the model into memory once at startup and reuse it across requests.' },
        { prompt: 'Why is `pickle` dangerous when loading untrusted third-party model files?', options: ['`pickle` can execute arbitrary Python code during deserialization', 'Pickle only stores strings', 'Pickle compresses floats lossily', 'Pickle requires root access'], correct_answer: '`pickle` can execute arbitrary Python code during deserialization', explanation: 'Prefer `safetensors`, `ONNX`, or verified artifacts over untrusted `pickle` files.' },
        { prompt: 'What is "feature drift"?', options: ['The statistical distribution of live input features diverges from the training data', 'The model file moves folders', 'Python upgrades versions', 'The learning rate increases'], correct_answer: 'The statistical distribution of live input features diverges from the training data', explanation: 'Drift degrades model accuracy even when no code changed.' }
      ],
      preds: [
        { code: 'import json\nw = json.loads(\'{"coef": [2, 3], "bias": 1}\')\nprint(w["coef"][0] * 4 + w["bias"])', options: ['9', '13', '7', 'KeyError'], correct_answer: '9', explanation: '`2 * 4 + 1 = 9`.' },
        { code: 'feats = [1.0, 2.0, 3.0]\nexpected_dim = 3\nprint(len(feats) == expected_dim)', options: ['True', 'False', '3', 'None'], correct_answer: 'True', explanation: 'Validating input feature dimensionality prevents shape crashes.' }
      ],
      blanks: [
        { prompt: 'Serialize Scikit-Learn models efficiently with `___` (or ONNX).', correct_answer: 'joblib', accepted_answers: ['joblib'], explanation: '`joblib.dump` / `joblib.load` handles large NumPy arrays efficiently.' },
        { prompt: 'When live input distributions shift away from training data, it is called data ___.', correct_answer: 'drift', accepted_answers: ['drift'], explanation: 'Data drift triggers model monitoring alerts and retraining.' }
      ],
      orders: [
        { prompt: 'Order the lifecycle of an ML prediction request:', options: ['Return JSON prediction + model_version', 'Validate incoming feature schema', 'Run model.predict()'], correct_answer: ['Validate incoming feature schema', 'Run model.predict()', 'Return JSON prediction + model_version'], explanation: 'Validate -> infer -> return prediction with version metadata.' },
        { prompt: 'Order the lines to deserialize JSON model weights and predict:', options: ['weights = json.loads(raw)', 'print(weights["w"] * 2 + weights["b"])', 'import json'], correct_answer: ['import json', 'weights = json.loads(raw)', 'print(weights["w"] * 2 + weights["b"])'], explanation: 'Import `json`, load weights, then compute prediction.' }
      ],
      fixes: [
        { prompt: 'Fix `predict_endpoint(payload, model)` so mismatched feature lengths return `(422, {"error": "dim_mismatch"})`.', starter_code: 'def predict_endpoint(payload: dict, weights: list):\n    return (200, {"pred": sum(a*b for a, b in zip(payload["features"], weights))})\n', solution_code: 'def predict_endpoint(payload: dict, weights: list):\n    feats = payload.get("features", [])\n    if len(feats) != len(weights):\n        return (422, {"error": "dim_mismatch"})\n    return (200, {"pred": round(sum(a * b for a, b in zip(feats, weights)), 4)})\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert predict_endpoint({"features": [1]}, [1, 2])[0] == 422 and predict_endpoint({"features": [1, 2]}, [3, 4]) == (200, {"pred": 11})', description: 'Validate feature dimension at API boundary' }], explanation: 'Check `len(feats) != len(weights)` before computing dot product.' },
        { prompt: 'Fix `detect_drift(train_mean, train_std, live_mean)` so it flags drift when `abs(live_mean - train_mean) > 2 * train_std`.', starter_code: 'def detect_drift(train_mean: float, train_std: float, live_mean: float) -> bool:\n    return live_mean > train_mean\n', solution_code: 'def detect_drift(train_mean: float, train_std: float, live_mean: float) -> bool:\n    return abs(live_mean - train_mean) > 2 * train_std\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert detect_drift(10.0, 1.0, 12.5) is True and detect_drift(10.0, 1.0, 11.0) is False', description: '2-sigma drift threshold' }], explanation: 'Compare absolute shift against `2 * train_std`.' }
      ],
      writes: [
        { prompt: 'Write `ModelRegistry` with `register(version, weights)` and `get(version)` returning the weights or raising `KeyError`.', starter_code: 'class ModelRegistry:\n    pass\n', solution_code: 'class ModelRegistry:\n    def __init__(self):\n        self._models = {}\n    def register(self, version: str, weights: dict):\n        self._models[version] = weights\n    def get(self, version: str) -> dict:\n        if version not in self._models:\n            raise KeyError(f"Unknown model version: {version}")\n        return self._models[version]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'reg = ModelRegistry(); reg.register("v1", {"w": 1}); assert reg.get("v1") == {"w": 1}', description: 'Model version registry' }], explanation: 'Store versioned model artifacts in a dictionary.' },
        { prompt: 'Write `route_canary(user_id: int, canary_pct: int) -> str` returning `"canary"` if `user_id % 100 < canary_pct` else `"stable"`.', starter_code: 'def route_canary(user_id: int, canary_pct: int) -> str:\n    pass\n', solution_code: 'def route_canary(user_id: int, canary_pct: int) -> str:\n    return "canary" if (user_id % 100) < canary_pct else "stable"\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert route_canary(105, 10) == "canary" and route_canary(150, 10) == "stable"', description: 'Deterministic canary routing' }], explanation: 'Use modulo 100 on `user_id` for consistent traffic splitting.' },
        { prompt: 'Write `batch_predict(batch: list[list[float]], weights: list[float], bias: float) -> list[float]`.', starter_code: 'def batch_predict(batch: list, weights: list, bias: float) -> list:\n    pass\n', solution_code: 'def batch_predict(batch: list, weights: list, bias: float) -> list:\n    return [round(sum(a * b for a, b in zip(row, weights)) + bias, 4) for row in batch]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert batch_predict([[1, 2], [0, 1]], [2, 3], 1) == [9, 4]', description: 'Batch inference' }], explanation: 'Evaluate linear model across every row in the batch.' }
      ]
    }
  ),

  // =========================================================================
  // UNIT 49: Deep Learning & Neural Networks with PyTorch (Stage L Part 1)
  // =========================================================================
  makeLesson(49, 'Deep Learning & Neural Networks with PyTorch', '49.1', 'Neural Network Fundamentals & Perceptrons', 'neural_network_perceptrons', 'dl_perceptrons', ['48.7'],
    ['Understand artificial neurons, weights, biases, and layers', 'Compute a forward pass through a 2-layer MLP', 'Explain why non-linear activations are required', 'Implement a neuron and dense layer in Python'],
    {
      micro1: {
        content: `### From Single Neuron to Multi-Layer Perceptron (MLP)\n\nA neuron computes \`z = w · x + b\`, then applies a non-linear **activation** \`a = act(z)\`. Stacking layers lets neural networks learn hierarchical representations.\n\n\`\`\`python\ndef neuron(x: list[float], w: list[float], b: float) -> float:\n    z = sum(xi * wi for xi, wi in zip(x, w)) + b\n    return max(0.0, z)  # ReLU activation\n\nprint(neuron([1.0, -2.0], [2.0, 1.0], 1.0))\n\`\`\``,
        explanation: 'Without non-linear activations, stacking 100 linear layers collapses into a single linear transformation!',
        mental_model: 'Each layer transforms input space into a new representation where classes become linearly separable.'
      },
      micro2: {
        content: `### Counting Trainable Parameters\n\nA Dense layer from \`in_features\` to \`out_features\` has \`in_features * out_features\` weights plus \`out_features\` biases.\n\n\`\`\`python\nin_f, out_f = 784, 128\nparams = in_f * out_f + out_f\nprint(params)  # 100,480\n\`\`\``,
        explanation: 'Parameter counting helps estimate GPU memory and overfitting risk.',
        mental_model: 'Every connection between two neurons is one weight parameter.'
      },
      mcqs: [
        { prompt: 'Why are non-linear activation functions (like ReLU) essential between neural network layers?', options: ['Without them, stacked linear layers collapse into a single linear function', 'Python cannot multiply matrices without ReLU', 'They delete biases', 'They make weights integers'], correct_answer: 'Without them, stacked linear layers collapse into a single linear function', explanation: 'A composition of linear maps is still linear; non-linearity unlocks universal function approximation.' },
        { prompt: 'How many trainable parameters does a Linear(10, 4) layer with bias have?', options: ['44', '40', '14', '4'], correct_answer: '44', explanation: '`10 * 4` weights + `4` biases = `44` parameters.' },
        { prompt: 'What is a "forward pass" in a neural network?', options: ['Computing layer outputs from input features through to final predictions', 'Updating weights with Adam', 'Computing derivatives backward', 'Splitting the dataset'], correct_answer: 'Computing layer outputs from input features through to final predictions', explanation: 'Data flows forward from input layer to output layer.' }
      ],
      preds: [
        { code: 'z = -3.5\nprint(max(0.0, z))', options: ['0.0', '-3.5', '3.5', '1.0'], correct_answer: '0.0', explanation: 'ReLU zeros out negative values.' },
        { code: 'dims = [4, 8, 2]\ntotal = sum(dims[i] * dims[i+1] + dims[i+1] for i in range(len(dims)-1))\nprint(total)', options: ['58', '48', '64', '40'], correct_answer: '58', explanation: '`(4*8 + 8) + (8*2 + 2) = 40 + 18 = 58`.' }
      ],
      blanks: [
        { prompt: 'A single artificial neuron computes `act(w · x + ___)`.', correct_answer: 'b', accepted_answers: ['b', 'bias'], explanation: 'The bias `b` shifts the activation threshold.' },
        { prompt: 'In PyTorch, a fully connected layer is `nn.___(in_features, out_features)`.', correct_answer: 'Linear', accepted_answers: ['Linear'], explanation: '`torch.nn.Linear` implements `x @ W.T + b`.' }
      ],
      orders: [
        { prompt: 'Order the steps of a 2-layer MLP forward pass:', options: ['Compute output layer logits', 'Apply ReLU to hidden pre-activations', 'Compute hidden layer z1 = x @ W1 + b1'], correct_answer: ['Compute hidden layer z1 = x @ W1 + b1', 'Apply ReLU to hidden pre-activations', 'Compute output layer logits'], explanation: 'Hidden linear -> hidden activation -> output linear.' },
        { prompt: 'Order the lines to compute a ReLU neuron:', options: ['z = sum(a * b for a, b in zip(x, w)) + bias', 'out = max(0.0, z)', 'print(out)'], correct_answer: ['z = sum(a * b for a, b in zip(x, w)) + bias', 'out = max(0.0, z)', 'print(out)'], explanation: 'Dot product + bias -> ReLU -> print.' }
      ],
      fixes: [
        { prompt: 'Fix `count_params(layer_sizes)` so it includes the bias terms `+ layer_sizes[i+1]`.', starter_code: 'def count_params(layer_sizes: list) -> int:\n    return sum(layer_sizes[i] * layer_sizes[i+1] for i in range(len(layer_sizes) - 1))\n', solution_code: 'def count_params(layer_sizes: list) -> int:\n    return sum(layer_sizes[i] * layer_sizes[i+1] + layer_sizes[i+1] for i in range(len(layer_sizes) - 1))\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert count_params([3, 4, 2]) == 26', description: 'Include bias parameters' }], explanation: 'Each layer adds `out_features` bias parameters.' },
        { prompt: 'Fix `dense_forward(x, W, b)` where `W` has shape `(out, in)`.', starter_code: 'def dense_forward(x: list, W: list, b: list) -> list:\n    return [sum(xi * wi for xi, wi in zip(x, row)) for row in W]\n', solution_code: 'def dense_forward(x: list, W: list, b: list) -> list:\n    return [sum(xi * wi for xi, wi in zip(x, row)) + bi for row, bi in zip(W, b)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert dense_forward([1, 2], [[1, 0], [0, 1]], [5, -1]) == [6, 1]', description: 'Add bias vector b' }], explanation: 'Add `bi` to each output neuron.' }
      ],
      writes: [
        { prompt: 'Write `mlp_forward(x: list[float], W1: list[list[float]], b1: list[float], W2: list[list[float]], b2: list[float]) -> list[float]` using ReLU on the hidden layer.', starter_code: 'def mlp_forward(x: list, W1: list, b1: list, W2: list, b2: list) -> list:\n    pass\n', solution_code: 'def mlp_forward(x: list, W1: list, b1: list, W2: list, b2: list) -> list:\n    h = [max(0.0, sum(xi * wi for xi, wi in zip(x, row)) + bi) for row, bi in zip(W1, b1)]\n    return [round(sum(hi * wi for hi, wi in zip(h, row)) + bi, 4) for row, bi in zip(W2, b2)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert mlp_forward([1, -2], [[1, 0], [0, 1]], [0, 0], [[2, 1]], [0.5]) == [2.5]', description: '2-layer MLP forward pass' }], explanation: 'Apply ReLU to `h`, then compute the linear output layer.' },
        { prompt: 'Write `perceptron_predict(x: list[float], w: list[float], b: float) -> int` returning `1` if `w·x + b >= 0` else `0`.', starter_code: 'def perceptron_predict(x: list, w: list, b: float) -> int:\n    pass\n', solution_code: 'def perceptron_predict(x: list, w: list, b: float) -> int:\n    return 1 if (sum(a * b_ for a, b_ in zip(x, w)) + b) >= 0 else 0\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert perceptron_predict([1, 1], [1, 1], -1.5) == 1 and perceptron_predict([0, 1], [1, 1], -1.5) == 0', description: 'Perceptron AND gate' }], explanation: 'Step function outputs 1 when pre-activation is non-negative.' },
        { prompt: 'Write `layer_output_shape(batch_size: int, out_features: int) -> tuple[int, int]`.', starter_code: 'def layer_output_shape(batch_size: int, out_features: int) -> tuple:\n    pass\n', solution_code: 'def layer_output_shape(batch_size: int, out_features: int) -> tuple:\n    return (batch_size, out_features)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert layer_output_shape(32, 128) == (32, 128)', description: 'Batched linear output shape' }], explanation: 'Linear layers preserve batch size and map to `out_features`.' }
      ]
    }
  ),

  makeLesson(49, 'Deep Learning & Neural Networks with PyTorch', '49.2', 'Activation & Loss Functions', 'activation_and_loss_functions', 'dl_activations_losses', ['49.1'],
    ['Compare ReLU, LeakyReLU, GELU, Sigmoid, and Tanh', 'Understand Cross-Entropy Loss for classification', 'Avoid dying ReLU and vanishing gradients', 'Implement activation and loss functions in Python'],
    {
      micro1: {
        content: `### Activation Functions\n\n- **ReLU**: \`max(0, x)\` — fast, avoids vanishing gradient for \`x > 0\`.\n- **LeakyReLU**: \`x if x > 0 else 0.01 * x\` — prevents "dying ReLU".\n- **Sigmoid/Tanh**: squash outputs, best for gates or final binary probabilities.\n\n\`\`\`python\ndef leaky_relu(x: float, alpha: float = 0.01) -> float:\n    return x if x > 0 else alpha * x\n\nprint(leaky_relu(-10.0))\n\`\`\``,
        explanation: 'ReLU and GELU dominate modern deep learning hidden layers.',
        mental_model: 'Activations are non-linear valves that decide how much signal passes forward.'
      },
      micro2: {
        content: `### Cross-Entropy Loss\n\nFor multi-class classification, **Cross-Entropy Loss** measures \`-log(p_target)\`, where \`p_target\` is the predicted probability for the true class.\n\n\`\`\`python\nimport math\np_target = 0.9\nprint(round(-math.log(p_target), 4))  # 0.1054 (low loss)\n\`\`\``,
        explanation: 'As `p_target -> 1`, loss -> `0`; as `p_target -> 0`, loss -> `+infinity`.',
        mental_model: 'Cross-entropy heavily punishes confident wrong predictions.'
      },
      mcqs: [
        { prompt: 'What is the "dying ReLU" problem?', options: ['Neurons stuck with negative pre-activations always output 0 and get zero gradient', 'ReLU overflows to infinity', 'ReLU takes too long to compute', 'ReLU outputs negative numbers'], correct_answer: 'Neurons stuck with negative pre-activations always output 0 and get zero gradient', explanation: 'LeakyReLU/GELU mitigate this by keeping a small non-zero slope for `x < 0`.' },
        { prompt: 'Which loss function is standard for multi-class classification in PyTorch?', options: ['nn.CrossEntropyLoss', 'nn.MSELoss', 'nn.L1Loss', 'nn.CosineSimilarity'], correct_answer: 'nn.CrossEntropyLoss', explanation: '`nn.CrossEntropyLoss` combines `LogSoftmax` and `NLLLoss`.' },
        { prompt: 'Why do Sigmoid and Tanh suffer from vanishing gradients in deep networks?', options: ['Their derivatives approach 0 in saturated tails (`|x| >> 0`)', 'They are discontinuous', 'They return integers', 'They have no derivatives'], correct_answer: 'Their derivatives approach 0 in saturated tails (`|x| >> 0`)', explanation: 'Multiplying many small `< 0.25` derivatives shrinks early-layer gradients to zero.' }
      ],
      preds: [
        { code: 'import math\nprint(round(-math.log(1.0), 2))', options: ['0.0', '1.0', '-1.0', 'inf'], correct_answer: '0.0', explanation: '`log(1.0) = 0.0`, so perfect confidence yields `0.0` loss.' },
        { code: 'xs = [-2.0, 0.0, 3.0]\nprint([x if x > 0 else 0.1 * x for x in xs])', options: ['[-0.2, 0.0, 3.0]', '[0.0, 0.0, 3.0]', '[-2.0, 0.0, 3.0]', '[0.2, 0.0, 3.0]'], correct_answer: '[-0.2, 0.0, 3.0]', explanation: 'LeakyReLU with `alpha=0.1` scales `-2.0` to `-0.2`.' }
      ],
      blanks: [
        { prompt: 'In PyTorch, `nn.CrossEntropyLoss` expects raw ___ (not softmax probabilities).', correct_answer: 'logits', accepted_answers: ['logits'], explanation: '`CrossEntropyLoss` applies `LogSoftmax` internally for numerical stability.' },
        { prompt: 'ReLU is defined as `___(0, x)`.', correct_answer: 'max', accepted_answers: ['max'], explanation: '`max(0, x)` passes positive values unchanged and zeros negatives.' }
      ],
      orders: [
        { prompt: 'Order the steps to compute Cross-Entropy Loss for a multi-class sample:', options: ['Take -log(probs[true_class])', 'Apply softmax to logits', 'Obtain raw logits from model'], correct_answer: ['Obtain raw logits from model', 'Apply softmax to logits', 'Take -log(probs[true_class])'], explanation: 'Logits -> softmax probabilities -> negative log likelihood.' },
        { prompt: 'Order the lines to compute ReLU derivative:', options: ['grad = [1.0 if z > 0 else 0.0 for z in zs]', 'print(grad)'], correct_answer: ['grad = [1.0 if z > 0 else 0.0 for z in zs]', 'print(grad)'], explanation: 'Compute indicator derivative, then print.' }
      ],
      fixes: [
        { prompt: 'Fix `cross_entropy_sample(probs, target_idx)` so `probs[target_idx] == 0` is clamped to `1e-15`.', starter_code: 'import math\ndef cross_entropy_sample(probs: list, target_idx: int) -> float:\n    return -math.log(probs[target_idx])\n', solution_code: 'import math\ndef cross_entropy_sample(probs: list, target_idx: int) -> float:\n    p = max(1e-15, probs[target_idx])\n    return round(-math.log(p), 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert cross_entropy_sample([0.0, 1.0], 1) == 0.0 and cross_entropy_sample([0.0, 1.0], 0) > 30', description: 'Clamp probability before log' }], explanation: 'Clamp with `max(1e-15, p)` to avoid `math.log(0)`.' },
        { prompt: 'Fix `tanh_approx(x)` using `(e^x - e^-x) / (e^x + e^-x)`.', starter_code: 'import math\ndef tanh_val(x: float) -> float:\n    return (math.exp(x) + math.exp(-x)) / (math.exp(x) - math.exp(-x))\n', solution_code: 'import math\ndef tanh_val(x: float) -> float:\n    return round(math.tanh(x), 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert tanh_val(0.0) == 0.0 and tanh_val(10.0) == 1.0', description: 'Correct tanh formula' }], explanation: 'Use `math.tanh(x)` (numerator is minus, denominator is plus).' }
      ],
      writes: [
        { prompt: 'Write `relu_batch(xs: list[float]) -> list[float]` and `relu_grad(xs: list[float]) -> list[float]`.', starter_code: 'def relu_batch(xs: list) -> list:\n    pass\n', solution_code: 'def relu_batch(xs: list) -> list:\n    return [max(0.0, x) for x in xs]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert relu_batch([-1.0, 0.0, 2.5]) == [0.0, 0.0, 2.5]', description: 'Batch ReLU' }], explanation: 'Apply `max(0.0, x)` element-wise.' },
        { prompt: 'Write `huber_loss(err: float, delta: float = 1.0) -> float` (`0.5*err^2` if `|err| <= delta` else `delta*(|err| - 0.5*delta)`).', starter_code: 'def huber_loss(err: float, delta: float = 1.0) -> float:\n    pass\n', solution_code: 'def huber_loss(err: float, delta: float = 1.0) -> float:\n    a = abs(err)\n    if a <= delta:\n        return round(0.5 * a * a, 4)\n    return round(delta * (a - 0.5 * delta), 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert huber_loss(0.5, 1.0) == 0.125 and huber_loss(3.0, 1.0) == 2.5', description: 'Huber robust loss' }], explanation: 'Quadratic near zero, linear for large outliers.' },
        { prompt: 'Write `swish(x: float) -> float` (`x * sigmoid(x)`) rounded to 4 decimals.', starter_code: 'import math\n\ndef swish(x: float) -> float:\n    pass\n', solution_code: 'import math\n\ndef swish(x: float) -> float:\n    sig = 1.0 / (1.0 + math.exp(-x))\n    return round(x * sig, 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert swish(0.0) == 0.0', description: 'Swish/SiLU activation' }], explanation: 'Multiply `x` by `sigmoid(x)`.' }
      ]
    }
  ),

  makeLesson(49, 'Deep Learning & Neural Networks with PyTorch', '49.3', 'Backpropagation & Gradient Descent', 'backpropagation', 'dl_backprop', ['49.2'],
    ['Trace forward and backward passes through a computation graph', 'Compute local gradients and apply the chain rule', 'Understand why zero_grad() is required in PyTorch', 'Implement a 2-step scalar/vector backprop engine in Python'],
    {
      micro1: {
        content: `### Computation Graphs & Backpropagation\n\nBackpropagation computes \`dL/dw\` for every weight in **one backward pass** by caching intermediate activations during the forward pass and multiplying local derivatives backward via the **chain rule**.\n\n\`\`\`python\n# Forward: z = w * x, loss = (z - y)^2\nx, y, w = 2.0, 10.0, 3.0\nz = w * x          # 6.0\ndloss_dz = 2 * (z - y)  # -8.0\ndloss_dw = dloss_dz * x # -16.0\nprint(dloss_dw)\n\`\`\``,
        explanation: 'Multiplying upstream gradient `dL/dz` by local derivative `dz/dw = x` yields `dL/dw`.',
        mental_model: 'Forward pass computes values and saves receipts; backward pass walks receipts in reverse multiplying gradients.'
      },
      micro2: {
        content: `### Why \`optimizer.zero_grad()\` Matters\n\nPyTorch **accumulates** gradients into \`.grad\` by default (useful for gradient accumulation across micro-batches). Forgetting \`optimizer.zero_grad()\` mixes previous batch gradients into the current step!\n\n\`\`\`python\ngrad = 0.0\ngrad += 1.5  # forgetting to reset mixes batches!\ngrad = 0.0  # zero_grad()\nprint(grad)\n\`\`\``,
        explanation: 'Always call `optimizer.zero_grad()` before `loss.backward()` in standard training loops.',
        mental_model: '`.grad` is a bucket: empty it before each new backward pass.'
      },
      mcqs: [
        { prompt: 'Why must `optimizer.zero_grad()` be called before `loss.backward()` in PyTorch?', options: ['PyTorch accumulates gradients into `.grad` rather than overwriting them', 'It deletes the model', 'It resets learning rate to 0', 'It clears GPU memory completely'], correct_answer: 'PyTorch accumulates gradients into `.grad` rather than overwriting them', explanation: 'Without `zero_grad()`, gradients from previous batches add up.' },
        { prompt: 'For `z = w * x`, what is the local derivative `dz / dw`?', options: ['x', 'w', '1', '0'], correct_answer: 'x', explanation: 'Differentiating `w * x` with respect to `w` gives `x`.' },
        { prompt: 'What is "exploding gradients"?', options: ['Gradients grow exponentially through deep layers, causing NaN weights', 'Gradients equal 0', 'Loss reaches 0', 'Batch size is 1'], correct_answer: 'Gradients grow exponentially through deep layers, causing NaN weights', explanation: 'Gradient clipping (`clip_grad_norm_`) prevents exploding gradients.' }
      ],
      preds: [
        { code: 'x, w, y = 3.0, 2.0, 10.0\nz = w * x\ndz = 2 * (z - y)\ndw = dz * x\nprint(dw)', options: ['-24.0', '-8.0', '24.0', '12.0'], correct_answer: '-24.0', explanation: '`z=6`, `dz = 2*(6-10) = -8`, `dw = -8 * 3 = -24.0`.' },
        { code: 'a, b = 2.0, 5.0\nc = a + b\n# dc/da = 1, dc/db = 1\nprint(1.0 * 10.0)', options: ['10.0', '7.0', '2.0', '5.0'], correct_answer: '10.0', explanation: 'An addition gate passes the upstream gradient (`10.0`) equally to both inputs.' }
      ],
      blanks: [
        { prompt: 'In PyTorch, trigger backpropagation from a scalar loss with `loss.___()`.', correct_answer: 'backward', accepted_answers: ['backward'], explanation: '`loss.backward()` populates `.grad` on all leaf tensors with `requires_grad=True`.' },
        { prompt: 'Reset accumulated parameter gradients with `optimizer.___()`.', correct_answer: 'zero_grad', accepted_answers: ['zero_grad'], explanation: '`optimizer.zero_grad()` clears `.grad` buffers.' }
      ],
      orders: [
        { prompt: 'Order the 4-step PyTorch training iteration:', options: ['optimizer.step()', 'loss.backward()', 'optimizer.zero_grad()', 'loss = criterion(model(x), y)'], correct_answer: ['optimizer.zero_grad()', 'loss = criterion(model(x), y)', 'loss.backward()', 'optimizer.step()'], explanation: 'Zero grads -> forward + loss -> backward -> optimizer step.' },
        { prompt: 'Order the backward pass for `L = (w*x - y)^2`:', options: ['dw = dL_dz * x', 'dL_dz = 2 * (w*x - y)', 'w -= lr * dw'], correct_answer: ['dL_dz = 2 * (w*x - y)', 'dw = dL_dz * x', 'w -= lr * dw'], explanation: 'Compute output grad -> input grad -> update weight.' }
      ],
      fixes: [
        { prompt: 'Fix `train_step(w, x, y, lr)` so `dw` uses `x` (the local derivative of `w * x`) instead of `w`.', starter_code: 'def train_step(w: float, x: float, y: float, lr: float) -> float:\n    err = (w * x) - y\n    dw = 2 * err * w\n    return round(w - lr * dw, 4)\n', solution_code: 'def train_step(w: float, x: float, y: float, lr: float) -> float:\n    err = (w * x) - y\n    dw = 2 * err * x\n    return round(w - lr * dw, 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert train_step(1.0, 2.0, 4.0, 0.1) == 1.8', description: 'Correct d(w*x)/dw = x' }], explanation: 'Derivative of `w * x` with respect to `w` is `x`, not `w`.' },
        { prompt: 'Fix `add_gate_backward(upstream_grad)` so addition distributes the upstream gradient unchanged to both inputs.', starter_code: 'def add_gate_backward(upstream_grad: float) -> tuple:\n    return (upstream_grad / 2, upstream_grad / 2)\n', solution_code: 'def add_gate_backward(upstream_grad: float) -> tuple:\n    return (upstream_grad, upstream_grad)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert add_gate_backward(6.0) == (6.0, 6.0)', description: 'Addition gate gradient distribution' }], explanation: 'For `c = a + b`, `dc/da = 1` and `dc/db = 1`, so both receive `upstream_grad`.' }
      ],
      writes: [
        { prompt: 'Write `mul_gate_backward(a: float, b: float, upstream_grad: float) -> tuple[float, float]` returning `(da, db)` for `c = a * b`.', starter_code: 'def mul_gate_backward(a: float, b: float, upstream_grad: float) -> tuple:\n    pass\n', solution_code: 'def mul_gate_backward(a: float, b: float, upstream_grad: float) -> tuple:\n    return (upstream_grad * b, upstream_grad * a)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert mul_gate_backward(2.0, 3.0, 5.0) == (15.0, 10.0)', description: 'Multiply gate swaps inputs' }], explanation: 'For `c = a * b`, `da = upstream * b` and `db = upstream * a`.' },
        { prompt: 'Write `relu_backward(x: float, upstream_grad: float) -> float` returning `upstream_grad` if `x > 0` else `0.0`.', starter_code: 'def relu_backward(x: float, upstream_grad: float) -> float:\n    pass\n', solution_code: 'def relu_backward(x: float, upstream_grad: float) -> float:\n    return upstream_grad if x > 0 else 0.0\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert relu_backward(2.0, 5.0) == 5.0 and relu_backward(-1.0, 5.0) == 0.0', description: 'ReLU gradient router' }], explanation: 'ReLU passes gradient only when `x > 0`.' },
        { prompt: 'Write `sgd_momentum_step(w: float, grad: float, velocity: float, lr: float, beta: float = 0.9) -> tuple[float, float]` returning `(new_w, new_velocity)` where `v = beta*v + grad` and `w -= lr*v`.', starter_code: 'def sgd_momentum_step(w: float, grad: float, velocity: float, lr: float, beta: float = 0.9) -> tuple:\n    pass\n', solution_code: 'def sgd_momentum_step(w: float, grad: float, velocity: float, lr: float, beta: float = 0.9) -> tuple:\n    new_v = beta * velocity + grad\n    new_w = w - lr * new_v\n    return (round(new_w, 4), round(new_v, 4))\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert sgd_momentum_step(10.0, 2.0, 1.0, 0.1, 0.9) == (9.71, 2.9)', description: 'SGD with momentum' }], explanation: 'Update exponential velocity buffer, then subtract `lr * new_v`.' }
      ]
    }
  ),

  makeLesson(49, 'Deep Learning & Neural Networks with PyTorch', '49.4', 'PyTorch Tensors & Autograd', 'pytorch_tensors_autograd', 'dl_pytorch', ['49.3'],
    ['Understand PyTorch Tensor shapes, dtypes, and devices (CPU/CUDA)', 'Use requires_grad and torch.no_grad() for inference', 'Avoid shape mismatch bugs in broadcasting and matmul', 'Implement mini-tensor operations and shape utilities'],
    {
      micro1: {
        content: `### PyTorch Tensors & Devices\n\nA PyTorch \`Tensor\` is like a NumPy array that can live on a **GPU (\`cuda\`)** and track gradients via **Autograd**.\n\n\`\`\`python\n# PyTorch idioms:\n# x = torch.tensor([1.0, 2.0], requires_grad=True)\n# with torch.no_grad(): preds = model(x)\nprint("Always move model and inputs to the same device!")\n\`\`\``,
        explanation: 'Mismatching CPU and CUDA tensors raises a `RuntimeError`; keep model and batch on the same device.',
        mental_model: 'A Tensor = N-dimensional array + optional device placement + optional autograd history.'
      },
      micro2: {
        content: `### \`model.eval()\` & \`torch.no_grad()\`\n\nDuring inference, call \`model.eval()\` (disables Dropout/BatchNorm training behavior) and wrap in \`with torch.no_grad():\` (skips building autograd graphs, saving huge memory).\n\n\`\`\`python\n# Inference checklist:\n# 1. model.eval()\n# 2. with torch.no_grad(): out = model(x)\nprint("no_grad saves memory and speeds up inference.")\n\`\`\``,
        explanation: 'Forgetting `model.eval()` leaves Dropout active during testing, causing random predictions!',
        mental_model: '`eval()` switches layers to test mode; `no_grad()` turns off the gradient tape.'
      },
      mcqs: [
        { prompt: 'Why should inference be wrapped in `with torch.no_grad():`?', options: ['Disables autograd graph tracking, reducing memory usage and speeding up inference', 'Deletes the model weights', 'Enables Dropout', 'Moves tensors to disk'], correct_answer: 'Disables autograd graph tracking, reducing memory usage and speeding up inference', explanation: 'Inference doesn\'t need gradients, so skipping graph construction saves RAM/VRAM.' },
        { prompt: 'What does `model.eval()` do in PyTorch?', options: ['Switches layers like Dropout and BatchNorm to deterministic evaluation behavior', 'Runs pytest', 'Computes loss.backward()', 'Freezes the optimizer'], correct_answer: 'Switches layers like Dropout and BatchNorm to deterministic evaluation behavior', explanation: '`eval()` disables stochastic Dropout and uses running stats in BatchNorm.' },
        { prompt: 'If `x` has shape `(32, 10)` and `y` has shape `(1, 10)`, what happens when computing `x + y`?', options: ['PyTorch broadcasts `y` across the batch dimension 32', 'RuntimeError', 'Output shape is `(1, 10)`', 'Only row 0 is added'], correct_answer: 'PyTorch broadcasts `y` across the batch dimension 32', explanation: 'Dimensions of size 1 broadcast cleanly to match 32.' }
      ],
      preds: [
        { code: 's1, s2 = (32, 128), (128, 64)\nprint((s1[0], s2[1]) if s1[1] == s2[0] else "mismatch")', options: ['(32, 64)', '(128, 128)', 'mismatch', '(64, 32)'], correct_answer: '(32, 64)', explanation: 'Matrix multiplication `(32, 128) @ (128, 64)` yields `(32, 64)`.' },
        { code: 'total = 2 * 3 * 4\nprint((total // 6, 6))', options: ['(4, 6)', '(6, 4)', '(2, 12)', 'Error'], correct_answer: '(4, 6)', explanation: 'Reshaping a 24-element tensor with `(-1, 6)` infers `4`.' }
      ],
      blanks: [
        { prompt: 'Disable gradient tracking during inference:\n`with torch.___():`', correct_answer: 'no_grad', accepted_answers: ['no_grad'], explanation: '`torch.no_grad()` disables autograd recording.' },
        { prompt: 'Enable gradient tracking on a tensor:\n`x = torch.tensor([1.0], ___=True)`', correct_answer: 'requires_grad', accepted_answers: ['requires_grad'], explanation: '`requires_grad=True` tells autograd to record operations on `x`.' }
      ],
      orders: [
        { prompt: 'Order the PyTorch inference steps:', options: ['preds = model(x)', 'model.eval()', 'with torch.no_grad():'], correct_answer: ['model.eval()', 'with torch.no_grad():', 'preds = model(x)'], explanation: 'Set eval mode -> enter no_grad context -> run forward pass.' },
        { prompt: 'Order the lines to check matmul shape compatibility:', options: ['if a[1] != b[0]: raise ValueError("bad shape")', 'print((a[0], b[1]))'], correct_answer: ['if a[1] != b[0]: raise ValueError("bad shape")', 'print((a[0], b[1]))'], explanation: 'Validate inner dims before printing output shape.' }
      ],
      fixes: [
        { prompt: 'Fix `infer_reshape(total_elems, known_dim)` so it returns `(total_elems // known_dim, known_dim)` and raises `ValueError` if not divisible.', starter_code: 'def infer_reshape(total_elems: int, known_dim: int) -> tuple:\n    return (total_elems // known_dim, known_dim)\n', solution_code: 'def infer_reshape(total_elems: int, known_dim: int) -> tuple:\n    if known_dim <= 0 or total_elems % known_dim != 0:\n        raise ValueError("Cannot reshape evenly")\n    return (total_elems // known_dim, known_dim)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert infer_reshape(24, 6) == (4, 6)', description: 'Validate -1 reshape' }], explanation: 'Verify `total_elems % known_dim == 0`.' },
        { prompt: 'Fix `can_broadcast(s1, s2)` for 2D shapes `(r1, c1)` and `(r2, c2)`.', starter_code: 'def can_broadcast(s1: tuple, s2: tuple) -> bool:\n    return s1 == s2\n', solution_code: 'def can_broadcast(s1: tuple, s2: tuple) -> bool:\n    return all(a == b or a == 1 or b == 1 for a, b in zip(s1, s2))\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert can_broadcast((32, 10), (1, 10)) is True and can_broadcast((32, 10), (32, 5)) is False', description: 'Broadcasting rule' }], explanation: 'Two dimensions are broadcast-compatible if they are equal or one of them is `1`.' }
      ],
      writes: [
        { prompt: 'Write `broadcast_shape(s1: tuple[int, int], s2: tuple[int, int]) -> tuple[int, int]` returning the resulting 2D broadcast shape or raising `ValueError`.', starter_code: 'def broadcast_shape(s1: tuple, s2: tuple) -> tuple:\n    pass\n', solution_code: 'def broadcast_shape(s1: tuple, s2: tuple) -> tuple:\n    out = []\n    for a, b in zip(s1, s2):\n        if a != b and a != 1 and b != 1:\n            raise ValueError("Incompatible broadcast shapes")\n        out.append(max(a, b))\n    return tuple(out)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert broadcast_shape((32, 1), (1, 10)) == (32, 10)', description: 'Compute broadcast output shape' }], explanation: 'Take `max(a, b)` along each compatible axis.' },
        { prompt: 'Write `numel(shape: tuple) -> int` returning total number of elements in a tensor of `shape`.', starter_code: 'def numel(shape: tuple) -> int:\n    pass\n', solution_code: 'def numel(shape: tuple) -> int:\n    prod = 1\n    for d in shape:\n        prod *= d\n    return prod\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert numel((2, 3, 4)) == 24', description: 'Tensor numel' }], explanation: 'Multiply all dimension sizes together.' },
        { prompt: 'Write `tensor_memory_mb(shape: tuple, bytes_per_elem: int = 4) -> float` rounded to 4 decimals.', starter_code: 'def tensor_memory_mb(shape: tuple, bytes_per_elem: int = 4) -> float:\n    pass\n', solution_code: 'def tensor_memory_mb(shape: tuple, bytes_per_elem: int = 4) -> float:\n    prod = 1\n    for d in shape: prod *= d\n    return round((prod * bytes_per_elem) / (1024 * 1024), 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert tensor_memory_mb((1024, 1024), 4) == 4.0', description: 'Compute tensor memory in MB' }], explanation: 'Multiply `numel * bytes_per_elem` and divide by `1024**2`.' }
      ]
    }
  ),

  makeLesson(49, 'Deep Learning & Neural Networks with PyTorch', '49.5', 'Training Loops, Optimizers & Regularization', 'training_loops_regularization', 'dl_training', ['49.4'],
    ['Structure clean epoch/batch training and validation loops', 'Compare SGD, Adam, and AdamW optimizers', 'Prevent overfitting with Dropout, Weight Decay, and Early Stopping', 'Implement early stopping and learning rate warmup in Python'],
    {
      micro1: {
        content: `### Regularization: Dropout & Early Stopping\n\nDeep networks have millions of parameters and easily overfit. **Dropout** randomly zeros activations during training; **Early Stopping** halts training when validation loss stops improving.\n\n\`\`\`python\nval_losses = [0.8, 0.6, 0.5, 0.52, 0.55]\nbest = min(val_losses)\nprint("Best val loss:", best)\n\`\`\``,
        explanation: 'Always save the model checkpoint with the *lowest validation loss*, not the final epoch.',
        mental_model: 'Early stopping is knowing when to walk away from the exam before you second-guess your answers.'
      },
      micro2: {
        content: `### Learning Rate Schedules (Warmup & Cosine Decay)\n\nTransformers and deep CNNs often **warm up** the learning rate linearly over the first few steps, then decay it smoothly.\n\n\`\`\`python\ndef linear_warmup(step: int, warmup_steps: int, base_lr: float) -> float:\n    if step >= warmup_steps: return base_lr\n    return base_lr * (step / warmup_steps)\n\nprint(linear_warmup(5, 10, 0.001))\n\`\`\``,
        explanation: 'Warmup prevents early large gradients from destabilizing Adam\'s variance estimates.',
        mental_model: 'Ease onto the highway (warmup), then cruise down (decay).'
      },
      mcqs: [
        { prompt: 'What does `EarlyStopping(patience=3)` do during training?', options: ['Stops training if validation loss does not improve for 3 consecutive epochs', 'Trains for exactly 3 epochs', 'Deletes 3 layers', 'Triples the learning rate'], correct_answer: 'Stops training if validation loss does not improve for 3 consecutive epochs', explanation: 'Patience tolerates brief plateaus before halting.' },
        { prompt: 'Why is `AdamW` preferred over standard `Adam` when using weight decay?', options: ['AdamW decouples weight decay from adaptive gradient scaling', 'AdamW uses zero memory', 'AdamW skips backpropagation', 'AdamW is only for trees'], correct_answer: 'AdamW decouples weight decay from adaptive gradient scaling', explanation: 'Decoupled weight decay regularizes weights consistently across parameters.' },
        { prompt: 'During inference (`model.eval()`), what does a `Dropout(p=0.5)` layer do?', options: ['Passes all activations through unchanged (identity)', 'Drops 50% of neurons randomly', 'Multiplies outputs by 0', 'Raises RuntimeError'], correct_answer: 'Passes all activations through unchanged (identity)', explanation: 'Dropout is only active during training.' }
      ],
      preds: [
        { code: 'lr = 0.001\nstep, warmup = 2, 10\nprint(lr * (step / warmup))', options: ['0.0002', '0.001', '0.005', '0.0001'], correct_answer: '0.0002', explanation: '20% through warmup gives `0.2 * 0.001 = 0.0002`.' },
        { code: 'losses = [1.0, 0.7, 0.5, 0.55]\nprint(losses.index(min(losses)))', options: ['2', '3', '0', '1'], correct_answer: '2', explanation: 'Epoch index `2` achieved the lowest loss (`0.5`).' }
      ],
      blanks: [
        { prompt: '___ randomly zeroes a fraction of activations during training to prevent co-adaptation.', correct_answer: 'Dropout', accepted_answers: ['Dropout', 'dropout'], explanation: 'Dropout forces redundant representations.' },
        { prompt: 'Save the best model weights whenever validation loss reaches a new ___.', correct_answer: 'minimum', accepted_answers: ['minimum', 'low'], explanation: 'Lower validation loss indicates better generalization.' }
      ],
      orders: [
        { prompt: 'Order the epoch training + validation loop:', options: ['Evaluate on validation set without gradients', 'Iterate training mini-batches & update weights', 'Check early stopping & save best checkpoint'], correct_answer: ['Iterate training mini-batches & update weights', 'Evaluate on validation set without gradients', 'Check early stopping & save best checkpoint'], explanation: 'Train epoch -> validate -> checkpoint / early stop.' },
        { prompt: 'Order the lines for linear warmup:', options: ['if step < warmup: return base_lr * (step / warmup)', 'return base_lr'], correct_answer: ['if step < warmup: return base_lr * (step / warmup)', 'return base_lr'], explanation: 'Scale linearly during warmup, otherwise return `base_lr`.' }
      ],
      fixes: [
        { prompt: 'Fix `should_stop(val_losses, patience)` so it stops only if the last `patience` epochs failed to beat the prior best.', starter_code: 'def should_stop(val_losses: list, patience: int) -> bool:\n    return len(val_losses) > patience\n', solution_code: 'def should_stop(val_losses: list, patience: int) -> bool:\n    if len(val_losses) <= patience: return False\n    best_idx = val_losses.index(min(val_losses))\n    return (len(val_losses) - 1 - best_idx) >= patience\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert should_stop([0.9, 0.5, 0.6, 0.7], 2) is True and should_stop([0.9, 0.5, 0.4], 2) is False', description: 'Early stopping patience check' }], explanation: 'Count how many epochs have elapsed since `best_idx`.' },
        { prompt: 'Fix `num_batches(n_samples, batch_size)` so partial final batches are counted (ceiling division).', starter_code: 'def num_batches(n_samples: int, batch_size: int) -> int:\n    return n_samples // batch_size\n', solution_code: 'def num_batches(n_samples: int, batch_size: int) -> int:\n    return (n_samples + batch_size - 1) // batch_size\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert num_batches(100, 32) == 4', description: 'Ceiling division for mini-batches' }], explanation: 'Use `(n + b - 1) // b` to include the remainder mini-batch.' }
      ],
      writes: [
        { prompt: 'Write `cosine_lr(step: int, total_steps: int, base_lr: float) -> float` computing `0.5 * base_lr * (1 + cos(pi * step / total_steps))` rounded to 6 decimals.', starter_code: 'import math\n\ndef cosine_lr(step: int, total_steps: int, base_lr: float) -> float:\n    pass\n', solution_code: 'import math\n\ndef cosine_lr(step: int, total_steps: int, base_lr: float) -> float:\n    return round(0.5 * base_lr * (1.0 + math.cos(math.pi * step / total_steps)), 6)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert cosine_lr(0, 100, 0.01) == 0.01 and cosine_lr(100, 100, 0.01) == 0.0', description: 'Cosine annealing schedule' }], explanation: 'Cosine decay smoothly anneals `base_lr` from `base_lr` down to `0`.' },
        { prompt: 'Write `EarlyStopper` class with `step(val_loss: float) -> bool` returning `True` when patience is exhausted.', starter_code: 'class EarlyStopper:\n    pass\n', solution_code: 'class EarlyStopper:\n    def __init__(self, patience: int):\n        self.patience = patience\n        self.best = float("inf")\n        self.bad_epochs = 0\n    def step(self, val_loss: float) -> bool:\n        if val_loss < self.best:\n            self.best = val_loss\n            self.bad_epochs = 0\n            return False\n        self.bad_epochs += 1\n        return self.bad_epochs >= self.patience\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'es = EarlyStopper(2); assert es.step(0.5) is False and es.step(0.6) is False and es.step(0.7) is True', description: 'Stateful EarlyStopper' }], explanation: 'Reset `bad_epochs` on improvement; increment otherwise.' },
        { prompt: 'Write `scale_dropout(activations: list[float], keep_mask: list[int], p: float) -> list[float]` implementing inverted dropout (`x * mask / (1 - p)`).', starter_code: 'def scale_dropout(activations: list, keep_mask: list, p: float) -> list:\n    pass\n', solution_code: 'def scale_dropout(activations: list, keep_mask: list, p: float) -> list:\n    scale = 1.0 / (1.0 - p)\n    return [round(a * m * scale, 4) for a, m in zip(activations, keep_mask)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert scale_dropout([2.0, 4.0], [1, 0], 0.5) == [4.0, 0.0]', description: 'Inverted dropout scaling' }], explanation: 'Scale kept activations by `1 / (1 - p)` so expected magnitude stays constant.' }
      ]
    }
  ),

  makeLesson(49, 'Deep Learning & Neural Networks with PyTorch', '49.6', 'Convolutional Neural Networks (CNNs)', 'convolutional_neural_networks', 'dl_cnn', ['49.5'],
    ['Understand 2D convolution, kernels, stride, and padding', 'Compute CNN output spatial dimensions', 'Understand max pooling and translation invariance', 'Implement 2D convolution and pooling in Python'],
    {
      micro1: {
        content: `### 2D Convolution & Spatial Features\n\nCNNs slide small learnable **kernels** (e.g. \`3x3\`) across images to detect edges, textures, and objects—sharing weights across all spatial positions.\n\n\`\`\`python\ndef conv_out_size(H: int, K: int, pad: int = 0, stride: int = 1) -> int:\n    return (H + 2 * pad - K) // stride + 1\n\nprint(conv_out_size(28, 3, pad=1, stride=1))  # 28 (same padding)\n\`\`\``,
        explanation: 'Weight sharing makes CNNs vastly more parameter-efficient than flattening images into an MLP.',
        mental_model: 'A conv filter is a sliding pattern detector scanning across the image.'
      },
      micro2: {
        content: `### Pooling & Hierarchical Vision\n\n**Max Pooling** downsamples feature maps (e.g. \`2x2\` stride 2 halves width and height), reducing compute and adding local translation invariance.\n\n\`\`\`python\npatch = [1, 4, 2, 3]\nprint(max(patch))  # 4\n\`\`\``,
        explanation: 'Early CNN layers detect edges; deeper layers combine edges into shapes and objects.',
        mental_model: 'Conv extracts features; Pooling summarizes and shrinks spatial resolution.'
      },
      mcqs: [
        { prompt: 'For a `32x32` image with a `3x3` kernel, `padding=1`, and `stride=1`, what is the output spatial size?', options: ['32x32', '30x30', '34x34', '16x16'], correct_answer: '32x32', explanation: '`(32 + 2*1 - 3) // 1 + 1 = 32`.' },
        { prompt: 'Why do CNNs outperform plain MLPs on image tasks?', options: ['Local receptive fields and weight sharing exploit 2D spatial structure with far fewer parameters', 'MLPs cannot process floats', 'CNNs ignore RGB channels', 'CNNs require no training'], correct_answer: 'Local receptive fields and weight sharing exploit 2D spatial structure with far fewer parameters', explanation: 'Spatial locality and translation equivariance are built into convolutions.' },
        { prompt: 'What does `2x2` MaxPool with `stride=2` do to a `16x16` feature map?', options: ['Downsamples it to `8x8` by taking the max of each `2x2` window', 'Doubles it to `32x32`', 'Adds 2 channels', 'Converts it to 1D'], correct_answer: 'Downsamples it to `8x8` by taking the max of each `2x2` window', explanation: 'Stride-2 `2x2` pooling halves both height and width.' }
      ],
      preds: [
        { code: 'H, K, P, S = 28, 5, 0, 1\nprint((H + 2*P - K) // S + 1)', options: ['24', '28', '23', '25'], correct_answer: '24', explanation: '`(28 - 5) // 1 + 1 = 24`.' },
        { code: 'img = [[1, 3], [2, 9]]\nprint(max(max(r) for r in img))', options: ['9', '3', '2', '1'], correct_answer: '9', explanation: 'Maximum value in the `2x2` window is `9`.' }
      ],
      blanks: [
        { prompt: 'Output size of a 2D conv layer is `(H + 2*P - K) // ___ + 1`.', correct_answer: 'stride', accepted_answers: ['stride', 'S'], explanation: 'Dividing by `stride` accounts for step size.' },
        { prompt: 'In PyTorch, a 2D convolutional layer is `nn.___(in_channels, out_channels, kernel_size)`.', correct_answer: 'Conv2d', accepted_answers: ['Conv2d'], explanation: '`nn.Conv2d` applies 2D spatial convolutions.' }
      ],
      orders: [
        { prompt: 'Order the layers in a classic CNN feature block:', options: ['nn.MaxPool2d(2)', 'nn.Conv2d(3, 16, 3, padding=1)', 'nn.ReLU()'], correct_answer: ['nn.Conv2d(3, 16, 3, padding=1)', 'nn.ReLU()', 'nn.MaxPool2d(2)'], explanation: 'Conv -> Activation -> Downsample.' },
        { prompt: 'Order the lines to compute 2D conv output size:', options: ['out = (H + 2*pad - K) // stride + 1', 'H, K, pad, stride = 64, 3, 1, 2', 'print(out)'], correct_answer: ['H, K, pad, stride = 64, 3, 1, 2', 'out = (H + 2*pad - K) // stride + 1', 'print(out)'], explanation: 'Set parameters, apply formula, print.' }
      ],
      fixes: [
        { prompt: 'Fix `conv2d_out_dim(h, k, pad, stride)` so it adds `+ 1` at the end.', starter_code: 'def conv2d_out_dim(h: int, k: int, pad: int = 0, stride: int = 1) -> int:\n    return (h + 2 * pad - k) // stride\n', solution_code: 'def conv2d_out_dim(h: int, k: int, pad: int = 0, stride: int = 1) -> int:\n    return (h + 2 * pad - k) // stride + 1\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert conv2d_out_dim(28, 3, 0, 1) == 26', description: 'Include +1 in conv formula' }], explanation: 'Standard conv output formula includes `+ 1`.' },
        { prompt: 'Fix `max_pool_2x2(grid)` so it steps by `2` instead of `1`.', starter_code: 'def max_pool_2x2(grid: list) -> list:\n    n = len(grid)\n    return [[max(grid[i][j], grid[i][j+1], grid[i+1][j], grid[i+1][j+1]) for j in range(0, n-1, 1)] for i in range(0, n-1, 1)]\n', solution_code: 'def max_pool_2x2(grid: list) -> list:\n    n = len(grid)\n    return [[max(grid[i][j], grid[i][j+1], grid[i+1][j], grid[i+1][j+1]) for j in range(0, n-1, 2)] for i in range(0, n-1, 2)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert max_pool_2x2([[1, 2, 3, 4], [5, 6, 7, 8], [0, 1, 2, 3], [4, 5, 6, 9]]) == [[6, 8], [5, 9]]', description: 'Stride-2 max pooling' }], explanation: 'Step by `2` in both `range` calls for non-overlapping `2x2` pooling.' }
      ],
      writes: [
        { prompt: 'Write `conv2d_valid(img: list[list[int]], kernel: list[list[int]]) -> list[list[int]]` computing valid 2D cross-correlation (stride=1, pad=0).', starter_code: 'def conv2d_valid(img: list, kernel: list) -> list:\n    pass\n', solution_code: 'def conv2d_valid(img: list, kernel: list) -> list:\n    H, W = len(img), len(img[0])\n    KH, KW = len(kernel), len(kernel[0])\n    out = []\n    for i in range(H - KH + 1):\n        row = []\n        for j in range(W - KW + 1):\n            val = sum(img[i+di][j+dj] * kernel[di][dj] for di in range(KH) for dj in range(KW))\n            row.append(val)\n        out.append(row)\n    return out\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert conv2d_valid([[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[1, 0], [0, 1]]) == [[6, 8], [12, 14]]', description: '2D valid convolution' }], explanation: 'Slide the kernel over all valid `(i, j)` positions and sum element-wise products.' },
        { prompt: 'Write `avg_pool_2x2(grid: list[list[float]]) -> list[list[float]]` computing stride-2 `2x2` average pooling.', starter_code: 'def avg_pool_2x2(grid: list) -> list:\n    pass\n', solution_code: 'def avg_pool_2x2(grid: list) -> list:\n    n = len(grid)\n    return [[round((grid[i][j] + grid[i][j+1] + grid[i+1][j] + grid[i+1][j+1]) / 4, 2) for j in range(0, n, 2)] for i in range(0, n, 2)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert avg_pool_2x2([[2, 2, 4, 4], [2, 2, 4, 4], [0, 0, 8, 8], [0, 0, 8, 8]]) == [[2.0, 4.0], [0.0, 8.0]]', description: '2x2 average pooling' }], explanation: 'Average each `2x2` block with stride 2.' },
        { prompt: 'Write `conv2d_params(in_c: int, out_c: int, k: int) -> int` returning total weights + biases (`out_c * in_c * k * k + out_c`).', starter_code: 'def conv2d_params(in_c: int, out_c: int, k: int) -> int:\n    pass\n', solution_code: 'def conv2d_params(in_c: int, out_c: int, k: int) -> int:\n    return out_c * in_c * k * k + out_c\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert conv2d_params(3, 16, 3) == 448', description: 'Conv2d parameter count' }], explanation: 'Each of `out_c` filters has `in_c * k * k` weights plus 1 bias.' }
      ]
    }
  ),

  makeLesson(49, 'Deep Learning & Neural Networks with PyTorch', '49.7', 'RNNs, LSTMs & Sequence Models', 'rnns_sequence_models', 'dl_rnn', ['49.6'],
    ['Model sequential data with recurrent hidden states', 'Understand vanishing gradients in vanilla RNNs and how LSTMs solve them', 'Pad variable-length sequences into batches', 'Implement a recurrent step and sequence padding in Python'],
    {
      micro1: {
        content: `### Recurrent Neural Networks (RNNs)\n\nRNNs process sequences step-by-step, maintaining a **hidden state** \`h_t = tanh(W_x * x_t + W_h * h_{t-1})\` that carries memory of earlier tokens.\n\n\`\`\`python\nimport math\nh = 0.0\nfor x in [1.0, 0.5, -0.5]:\n    h = math.tanh(0.8 * x + 0.5 * h)\nprint(round(h, 4))\n\`\`\``,
        explanation: 'Sharing weights across time steps lets RNNs process variable-length sequences.',
        mental_model: 'An RNN is a for-loop over time that passes a summary vector `h` from step to step.'
      },
      micro2: {
        content: `### LSTMs & Sequence Padding\n\nVanilla RNNs forget long-range context due to vanishing gradients. **LSTMs** add a **cell state highway** and forget/input/output gates. Variable-length sequences in a batch are padded with \`0\` to match the longest sequence.\n\n\`\`\`python\nseqs = [[1, 2], [3, 4, 5]]\npadded = [s + [0] * (3 - len(s)) for s in seqs]\nprint(padded)\n\`\`\``,
        explanation: 'Padding lets variable-length sentences form rectangular GPU tensors.',
        mental_model: 'LSTM gates act like a smart notepad: decide what to write, what to keep, and what to read.'
      },
      mcqs: [
        { prompt: 'Why do LSTMs handle long-range dependencies better than vanilla RNNs?', options: ['An additive cell state and learned gates prevent gradients from vanishing across many steps', 'LSTMs have no weights', 'LSTMs ignore sequence order', 'LSTMs only work on images'], correct_answer: 'An additive cell state and learned gates prevent gradients from vanishing across many steps', explanation: 'The cell state highway preserves gradient flow over long sequences.' },
        { prompt: 'Why is sequence padding (with an attention/padding mask) needed when batching text in PyTorch?', options: ['Tensors in a batch must have uniform length along the sequence dimension', 'Python lists cannot hold ints', 'Padding improves spelling', 'Masks increase vocabulary size'], correct_answer: 'Tensors in a batch must have uniform length along the sequence dimension', explanation: 'Rectangular tensors require all rows in a batch to have equal length.' },
        { prompt: 'What is the main limitation of sequential RNNs compared to Transformers?', options: ['Time step `t` depends on `t-1`, preventing parallelization across sequence length during training', 'RNNs cannot process numbers', 'RNNs have no hidden state', 'RNNs cannot use PyTorch'], correct_answer: 'Time step `t` depends on `t-1`, preventing parallelization across sequence length during training', explanation: 'Sequential recurrence limits GPU parallelism.' }
      ],
      preds: [
        { code: 'seqs = [[4, 5], [1, 2, 3, 4]]\nmax_len = max(len(s) for s in seqs)\nprint([len(s + [0]*(max_len - len(s))) for s in seqs])', options: ['[4, 4]', '[2, 4]', '[4, 2]', '[2, 2]'], correct_answer: '[4, 4]', explanation: 'Both sequences are padded to `max_len = 4`.' },
        { code: 'h = 1.0\nfor _ in range(3): h *= 0.5\nprint(h)', options: ['0.125', '0.5', '0.25', '0.0'], correct_answer: '0.125', explanation: 'Repeated multiplication `< 1` illustrates exponential decay (vanishing signal).' }
      ],
      blanks: [
        { prompt: 'An LSTM uses a forget ___ to decide what past information to discard.', correct_answer: 'gate', accepted_answers: ['gate'], explanation: 'Sigmoid gates output values in `(0, 1)` to retain or forget information.' },
        { prompt: 'Short sequences in a mini-batch are extended with ___ tokens to match the longest sequence.', correct_answer: 'pad', accepted_answers: ['pad', 'padding', '0'], explanation: 'Padding tokens equalize sequence lengths.' }
      ],
      orders: [
        { prompt: 'Order the steps of processing a mini-batch of variable-length sentences:', options: ['Run RNN/LSTM forward pass', 'Pad sequences to max_len & build mask', 'Tokenize sentences into IDs'], correct_answer: ['Tokenize sentences into IDs', 'Pad sequences to max_len & build mask', 'Run RNN/LSTM forward pass'], explanation: 'Tokenize -> pad + mask -> run sequence model.' },
        { prompt: 'Order the lines for a scalar RNN loop:', options: ['h = 0.0', 'for x in seq: h = math.tanh(x + 0.5 * h)', 'print(h)'], correct_answer: ['h = 0.0', 'for x in seq: h = math.tanh(x + 0.5 * h)', 'print(h)'], explanation: 'Initialize hidden state -> loop over time steps -> print.' }
      ],
      fixes: [
        { prompt: 'Fix `pad_sequences(seqs, pad_val=0)` so it handles an empty `seqs` list without crashing.', starter_code: 'def pad_sequences(seqs: list, pad_val: int = 0) -> list:\n    m = max(len(s) for s in seqs)\n    return [s + [pad_val] * (m - len(s)) for s in seqs]\n', solution_code: 'def pad_sequences(seqs: list, pad_val: int = 0) -> list:\n    if not seqs: return []\n    m = max(len(s) for s in seqs)\n    return [s + [pad_val] * (m - len(s)) for s in seqs]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert pad_sequences([]) == [] and pad_sequences([[1], [2, 3]]) == [[1, 0], [2, 3]]', description: 'Safe sequence padding' }], explanation: 'Return `[]` early if `seqs` is empty.' },
        { prompt: 'Fix `make_padding_mask(seqs, pad_val=0)` so real tokens are `1` and pad tokens are `0`.', starter_code: 'def make_padding_mask(padded: list, pad_val: int = 0) -> list:\n    return [[1 if x == pad_val else 0 for x in row] for row in padded]\n', solution_code: 'def make_padding_mask(padded: list, pad_val: int = 0) -> list:\n    return [[0 if x == pad_val else 1 for x in row] for row in padded]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert make_padding_mask([[5, 0], [5, 6]]) == [[1, 0], [1, 1]]', description: 'Mask 1 for real tokens, 0 for pad' }], explanation: 'Assign `0` to `pad_val` and `1` to real tokens.' }
      ],
      writes: [
        { prompt: 'Write `rnn_forward_scalar(seq: list[float], wx: float, wh: float, b: float) -> list[float]` returning hidden states `h_t = round(tanh(wx*x + wh*h), 4)` starting from `h=0.0`.', starter_code: 'import math\n\ndef rnn_forward_scalar(seq: list, wx: float, wh: float, b: float) -> list:\n    pass\n', solution_code: 'import math\n\ndef rnn_forward_scalar(seq: list, wx: float, wh: float, b: float) -> list:\n    h = 0.0\n    states = []\n    for x in seq:\n        h = math.tanh(wx * x + wh * h + b)\n        states.append(round(h, 4))\n    return states\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert len(rnn_forward_scalar([1.0, 0.0], 1.0, 0.5, 0.0)) == 2', description: 'RNN hidden state trace' }], explanation: 'Update `h` at each time step and record rounded states.' },
        { prompt: 'Write `truncate_and_pad(seq: list[int], max_len: int, pad_val: int = 0) -> list[int]` returning a list of exact length `max_len`.', starter_code: 'def truncate_and_pad(seq: list, max_len: int, pad_val: int = 0) -> list:\n    pass\n', solution_code: 'def truncate_and_pad(seq: list, max_len: int, pad_val: int = 0) -> list:\n    trimmed = seq[:max_len]\n    return trimmed + [pad_val] * (max_len - len(trimmed))\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert truncate_and_pad([1, 2, 3, 4], 2) == [1, 2] and truncate_and_pad([1], 3) == [1, 0, 0]', description: 'Fixed-length sequence normalization' }], explanation: 'Slice to `max_len` first, then pad if shorter.' },
        { prompt: 'Write `causal_mask(n: int) -> list[list[int]]` returning an `n x n` lower-triangular matrix of 1s and 0s.', starter_code: 'def causal_mask(n: int) -> list:\n    pass\n', solution_code: 'def causal_mask(n: int) -> list:\n    return [[1 if j <= i else 0 for j in range(n)] for i in range(n)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert causal_mask(3) == [[1, 0, 0], [1, 1, 0], [1, 1, 1]]', description: 'Lower-triangular causal mask' }], explanation: 'Allow position `i` to attend only to `j <= i`.' }
      ]
    }
  ),

  // =========================================================================
  // UNIT 50: Modern AI: Transformers, LLMs & RAG (Stage L Part 2)
  // =========================================================================
  makeLesson(50, 'Modern AI: Transformers, LLMs & RAG', '50.1', 'Tokenization & Text Embeddings', 'tokenization_and_embeddings', 'ai_embeddings', ['49.7'],
    ['Understand subword tokenization (BPE) vs word tokenization', 'Build vocabulary mappings and token ID encoders', 'Represent tokens as dense embedding vectors', 'Implement a tokenizer and embedding lookup in Python'],
    {
      micro1: {
        content: `### Subword Tokenization & Vocabularies\n\nLLMs don't read raw characters or full words—they use **subword tokenization** (like BPE) to balance vocabulary size and handle rare/unknown words.\n\n\`\`\`python\nvocab = {"<unk>": 0, "hello": 1, "world": 2}\ntokens = ["hello", "vyntax"]\nids = [vocab.get(t, vocab["<unk>"]) for t in tokens]\nprint(ids)  # [1, 0]\n\`\`\``,
        explanation: 'Mapping unknown tokens to `<unk>` prevents `KeyError` crashes at inference time.',
        mental_model: 'A tokenizer is a dictionary translating human text into integer IDs for the embedding table.'
      },
      micro2: {
        content: `### Dense Embeddings\n\nAn **embedding layer** is a lookup table mapping each token ID to a dense vector (e.g. 768 floats) where semantically similar words sit close together.\n\n\`\`\`python\nemb_table = [[0.1, 0.2], [0.9, 0.8]]\nprint(emb_table[1])\n\`\`\``,
        explanation: 'Embeddings turn discrete IDs into continuous geometry that neural networks can differentiate.',
        mental_model: 'An embedding table is an array of learned coordinate vectors indexed by token ID.'
      },
      mcqs: [
        { prompt: 'Why do modern LLMs use subword tokenization (BPE) instead of word-level tokenization?', options: ['It handles rare/new words cleanly with a compact fixed vocabulary', 'It removes spaces from English', 'It encrypts text', 'It eliminates numbers'], correct_answer: 'It handles rare/new words cleanly with a compact fixed vocabulary', explanation: 'Subwords split unknown words into known pieces instead of mapping everything to `<unk>`.' },
        { prompt: 'What is an embedding matrix of shape `(50000, 768)`?', options: ['A lookup table mapping 50,000 token IDs to 768-dimensional vectors', '50,000 images', '768 layers', 'A SQL table'], correct_answer: 'A lookup table mapping 50,000 token IDs to 768-dimensional vectors', explanation: 'Each row corresponds to one token ID.' },
        { prompt: 'How can you measure semantic similarity between two text embedding vectors?', options: ['Cosine similarity', 'String length difference', 'Alphabetical sorting', 'ASCII sum'], correct_answer: 'Cosine similarity', explanation: 'Cosine similarity compares the angle between normalized embedding vectors.' }
      ],
      preds: [
        { code: 'vocab = {"<unk>": 0, "ai": 1, "py": 2}\nprint([vocab.get(w, 0) for w in ["py", "rust"]])', options: ['[2, 0]', '[2, 1]', 'KeyError', '[1, 2]'], correct_answer: '[2, 0]', explanation: '`"py"` maps to `2` and unknown `"rust"` maps to `0`.' },
        { code: 'embs = {1: [1.0, 0.0], 2: [0.0, 1.0]}\nprint(embs[1][0] + embs[2][1])', options: ['2.0', '1.0', '0.0', 'KeyError'], correct_answer: '2.0', explanation: '`1.0 + 1.0 = 2.0`.' }
      ],
      blanks: [
        { prompt: 'Modern LLMs split text into ___ units (like BPE) rather than whole words.', correct_answer: 'subword', accepted_answers: ['subword', 'token'], explanation: 'Subword tokenization balances vocabulary size and coverage.' },
        { prompt: 'An embedding layer maps integer token IDs to dense ___ vectors.', correct_answer: 'float', accepted_answers: ['float', 'continuous', 'embedding'], explanation: 'Continuous float vectors enable gradient-based learning.' }
      ],
      orders: [
        { prompt: 'Order the text-to-vector pipeline:', options: ['Look up embedding vectors for each ID', 'Tokenize raw text into subwords', 'Map tokens to integer IDs'], correct_answer: ['Tokenize raw text into subwords', 'Map tokens to integer IDs', 'Look up embedding vectors for each ID'], explanation: 'Text -> tokens -> IDs -> embedding vectors.' },
        { prompt: 'Order the lines to build a vocabulary from tokens:', options: ['vocab = {tok: i for i, tok in enumerate(sorted(set(tokens)))}', 'print(vocab)'], correct_answer: ['vocab = {tok: i for i, tok in enumerate(sorted(set(tokens)))}', 'print(vocab)'], explanation: 'Assign deterministic indices to unique sorted tokens.' }
      ],
      fixes: [
        { prompt: 'Fix `encode_tokens(tokens, vocab)` so unknown tokens fall back to `vocab["<unk>"]` instead of raising `KeyError`.', starter_code: 'def encode_tokens(tokens: list, vocab: dict) -> list:\n    return [vocab[t] for t in tokens]\n', solution_code: 'def encode_tokens(tokens: list, vocab: dict) -> list:\n    unk = vocab.get("<unk>", 0)\n    return [vocab.get(t, unk) for t in tokens]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert encode_tokens(["hi", "xyz"], {"<unk>": 0, "hi": 1}) == [1, 0]', description: 'Handle unknown tokens' }], explanation: 'Use `vocab.get(t, unk)` for safe encoding.' },
        { prompt: 'Fix `mean_pool_embeddings(vectors)` so it averages each coordinate across all tokens.', starter_code: 'def mean_pool_embeddings(vectors: list) -> list:\n    return vectors[0]\n', solution_code: 'def mean_pool_embeddings(vectors: list) -> list:\n    if not vectors: return []\n    d = len(vectors[0])\n    return [round(sum(v[i] for v in vectors) / len(vectors), 4) for i in range(d)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert mean_pool_embeddings([[1.0, 3.0], [3.0, 5.0]]) == [2.0, 4.0]', description: 'Mean pool token embeddings' }], explanation: 'Average each embedding dimension across all token vectors.' }
      ],
      writes: [
        { prompt: 'Write `build_vocab(texts: list[str]) -> dict[str, int]` starting with `"<pad>": 0, "<unk>": 1` followed by sorted unique lowercased words.', starter_code: 'def build_vocab(texts: list) -> dict:\n    pass\n', solution_code: 'def build_vocab(texts: list) -> dict:\n    vocab = {"<pad>": 0, "<unk>": 1}\n    words = sorted({w for t in texts for w in t.lower().split()})\n    for w in words:\n        if w not in vocab:\n            vocab[w] = len(vocab)\n    return vocab\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'v = build_vocab(["Hello world", "hello ai"]); assert v["<pad>"] == 0 and v["ai"] == 2 and v["hello"] == 3', description: 'Build deterministic vocabulary' }], explanation: 'Reserve special tokens 0 and 1, then index sorted unique words.' },
        { prompt: 'Write `decode_ids(ids: list[int], vocab: dict[str, int]) -> str` converting IDs back to space-joined tokens.', starter_code: 'def decode_ids(ids: list, vocab: dict) -> str:\n    pass\n', solution_code: 'def decode_ids(ids: list, vocab: dict) -> str:\n    inv = {idx: tok for tok, idx in vocab.items()}\n    return " ".join(inv.get(i, "<unk>") for i in ids)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert decode_ids([1, 2], {"<unk>": 0, "hi": 1, "py": 2}) == "hi py"', description: 'Decode token IDs' }], explanation: 'Invert the vocabulary dictionary and join decoded tokens.' },
        { prompt: 'Write `embed_sequence(ids: list[int], table: list[list[float]]) -> list[list[float]]`.', starter_code: 'def embed_sequence(ids: list, table: list) -> list:\n    pass\n', solution_code: 'def embed_sequence(ids: list, table: list) -> list:\n    return [table[i] for i in ids]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert embed_sequence([1, 0], [[0.1, 0.2], [0.9, 0.8]]) == [[0.9, 0.8], [0.1, 0.2]]', description: 'Embedding lookup' }], explanation: 'Index `table` by each token ID.' }
      ]
    }
  ),

  makeLesson(50, 'Modern AI: Transformers, LLMs & RAG', '50.2', 'Self-Attention & Transformer Architecture', 'self_attention_transformers', 'ai_transformers', ['50.1'],
    ['Understand Scaled Dot-Product Attention (Q, K, V)', 'Explain why scaling by 1/sqrt(d_k) stabilizes softmax', 'Understand Multi-Head Attention and Positional Encodings', 'Implement scaled dot-product attention in Python'],
    {
      micro1: {
        content: `### Scaled Dot-Product Attention\n\nTransformers replace recurrence with **Self-Attention**: every token compares its **Query (Q)** against all **Keys (K)**, scales by \`1 / sqrt(d_k)\`, applies **Softmax**, and takes a weighted sum of **Values (V)**.\n\n\`\`\`python\n# Attention(Q, K, V) = softmax((Q @ K.T) / sqrt(d_k)) @ V\nimport math\nscores = [2.0, 4.0]\nd_k = 4\nscaled = [s / math.sqrt(d_k) for s in scores]\nprint(scaled)\n\`\`\``,
        explanation: 'Dividing by `sqrt(d_k)` prevents dot products from growing too large and saturating softmax.',
        mental_model: 'Attention is a soft dictionary lookup: Query asks a question, Keys advertise relevance, Values return content.'
      },
      micro2: {
        content: `### Positional Encoding & Multi-Head Attention\n\nBecause self-attention is permutation-invariant, Transformers add **Positional Encodings** to embeddings so token order is preserved. **Multi-Head Attention** runs multiple attention subspaces in parallel.\n\n\`\`\`python\n# Residual connection + LayerNorm: x = norm(x + sublayer(x))\nprint("Residuals let deep Transformers train stably.")\n\`\`\``,
        explanation: 'Without positional encodings, `"dog bites man"` and `"man bites dog"` would look identical to self-attention!',
        mental_model: 'Multi-head attention lets the model focus on syntax, coreference, and semantics simultaneously.'
      },
      mcqs: [
        { prompt: 'Why does Scaled Dot-Product Attention divide `Q @ K.T` by `sqrt(d_k)`?', options: ['Prevents large dot products from pushing softmax into tiny-gradient saturation', 'Makes the matrix square', 'Removes negative numbers', 'Reduces sequence length'], correct_answer: 'Prevents large dot products from pushing softmax into tiny-gradient saturation', explanation: 'Variance of dot product grows with `d_k`, so dividing by `sqrt(d_k)` keeps variance at 1.' },
        { prompt: 'Why do Transformers require Positional Encodings (or RoPE)?', options: ['Self-attention alone has no built-in notion of token order', 'Softmax deletes positions', 'GPUs sort tokens alphabetically', 'Embeddings are 1D'], correct_answer: 'Self-attention alone has no built-in notion of token order', explanation: 'Unlike RNNs, attention processes all tokens in parallel without sequential order.' },
        { prompt: 'What is the time/memory complexity of full self-attention with respect to sequence length `N`?', options: ['O(N^2)', 'O(N)', 'O(log N)', 'O(1)'], correct_answer: 'O(N^2)', explanation: 'Every token attends to all `N` tokens, creating an `N x N` attention matrix.' }
      ],
      preds: [
        { code: 'd_k = 64\nprint(16.0 / (d_k ** 0.5))', options: ['2.0', '0.25', '4.0', '8.0'], correct_answer: '2.0', explanation: '`sqrt(64) = 8`, and `16 / 8 = 2.0`.' },
        { code: 'attn_weights = [0.7, 0.3]\nvalues = [[10.0, 0.0], [0.0, 10.0]]\nprint([round(attn_weights[0]*values[0][i] + attn_weights[1]*values[1][i], 1) for i in range(2)])', options: ['[7.0, 3.0]', '[10.0, 10.0]', '[3.0, 7.0]', '[5.0, 5.0]'], correct_answer: '[7.0, 3.0]', explanation: 'Attention takes the weighted combination of Value vectors.' }
      ],
      blanks: [
        { prompt: 'Self-attention computes `softmax((Q @ K.T) / sqrt(___)) @ V`.', correct_answer: 'd_k', accepted_answers: ['d_k', 'dk'], explanation: '`d_k` is the key/query head dimension.' },
        { prompt: 'Decoder-only LLMs (like GPT/Gemini) use a ___ mask so tokens cannot peek at future tokens.', correct_answer: 'causal', accepted_answers: ['causal', 'triangular'], explanation: 'Causal masking zeroes out future positions before softmax.' }
      ],
      orders: [
        { prompt: 'Order the steps of Scaled Dot-Product Attention:', options: ['Multiply attention weights by V', 'Compute Q @ K.T and scale by 1/sqrt(d_k)', 'Apply softmax to get attention weights'], correct_answer: ['Compute Q @ K.T and scale by 1/sqrt(d_k)', 'Apply softmax to get attention weights', 'Multiply attention weights by V'], explanation: 'Score & scale -> softmax -> weighted sum of Values.' },
        { prompt: 'Order the Transformer encoder block layers:', options: ['Residual + LayerNorm', 'Multi-Head Self-Attention', 'Feed-Forward Network + Residual + LayerNorm'], correct_answer: ['Multi-Head Self-Attention', 'Residual + LayerNorm', 'Feed-Forward Network + Residual + LayerNorm'], explanation: 'Attention -> Add&Norm -> FFN -> Add&Norm.' }
      ],
      fixes: [
        { prompt: 'Fix `scale_attention_scores(scores, d_k)` so it divides by `sqrt(d_k)` instead of `d_k`.', starter_code: 'def scale_attention_scores(scores: list, d_k: int) -> list:\n    return [s / d_k for s in scores]\n', solution_code: 'def scale_attention_scores(scores: list, d_k: int) -> list:\n    scale = d_k ** 0.5\n    return [round(s / scale, 4) for s in scores]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert scale_attention_scores([4.0, 8.0], 16) == [1.0, 2.0]', description: 'Scale by sqrt(d_k)' }], explanation: 'Divide by `d_k ** 0.5`.' },
        { prompt: 'Fix `apply_causal_mask(scores, pos)` so positions `> pos` are set to `-1e9` before softmax.', starter_code: 'def apply_causal_mask(scores: list, pos: int) -> list:\n    return [0.0 if i > pos else s for i, s in enumerate(scores)]\n', solution_code: 'def apply_causal_mask(scores: list, pos: int) -> list:\n    return [-1e9 if i > pos else s for i, s in enumerate(scores)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert apply_causal_mask([1.0, 2.0, 3.0], 1) == [1.0, 2.0, -1e9]', description: 'Mask future tokens with -inf/-1e9' }], explanation: 'Setting masked logits to `0.0` still gives non-zero `exp(0)=1` in softmax! Use `-1e9`.' }
      ],
      writes: [
        { prompt: 'Write `attention_1q(q: list[float], keys: list[list[float]], values: list[list[float]]) -> list[float]` computing scaled dot-product attention for a single query vector.', starter_code: 'import math\n\ndef attention_1q(q: list, keys: list, values: list) -> list:\n    pass\n', solution_code: 'import math\n\ndef attention_1q(q: list, keys: list, values: list) -> list:\n    d_k = len(q)\n    scores = [sum(qi * ki for qi, ki in zip(q, k)) / math.sqrt(d_k) for k in keys]\n    m = max(scores)\n    exps = [math.exp(s - m) for s in scores]\n    w_sum = sum(exps)\n    weights = [e / w_sum for e in exps]\n    d_v = len(values[0])\n    return [round(sum(weights[i] * values[i][j] for i in range(len(values))), 4) for j in range(d_v)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'out = attention_1q([1.0, 0.0], [[1.0, 0.0], [0.0, 1.0]], [[10.0, 0.0], [0.0, 10.0]]); assert out[0] > out[1]', description: 'Scaled dot-product attention' }], explanation: 'Compute scaled Q·K scores, apply stable softmax, and weight V.' },
        { prompt: 'Write `head_dim(d_model: int, num_heads: int) -> int` raising `ValueError` if not evenly divisible.', starter_code: 'def head_dim(d_model: int, num_heads: int) -> int:\n    pass\n', solution_code: 'def head_dim(d_model: int, num_heads: int) -> int:\n    if d_model % num_heads != 0:\n        raise ValueError("d_model must be divisible by num_heads")\n    return d_model // num_heads\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert head_dim(768, 12) == 64', description: 'Multi-head dimension split' }], explanation: 'Each head receives `d_model // num_heads` dimensions.' },
        { prompt: 'Write `residual_add(x: list[float], sublayer_out: list[float]) -> list[float]`.', starter_code: 'def residual_add(x: list, sublayer_out: list) -> list:\n    pass\n', solution_code: 'def residual_add(x: list, sublayer_out: list) -> list:\n    return [round(a + b, 4) for a, b in zip(x, sublayer_out)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert residual_add([1.0, 2.0], [0.5, -0.5]) == [1.5, 1.5]', description: 'Residual skip connection' }], explanation: 'Add input `x` element-wise to the sublayer output.' }
      ]
    }
  ),

  makeLesson(50, 'Modern AI: Transformers, LLMs & RAG', '50.3', 'Natural Language Processing (NLP) Pipelines', 'nlp_pipelines', 'ai_nlp', ['50.2'],
    ['Build text preprocessing, stopword removal, and n-gram pipelines', 'Compute TF-IDF relevance scores', 'Perform sentiment/text classification and named entity heuristics', 'Implement n-gram and TF-IDF helpers in Python'],
    {
      micro1: {
        content: `### Classic & Modern NLP Pipelines\n\nEven in the LLM era, lightweight NLP primitives—**tokenization**, **n-grams**, and **TF-IDF**—power fast search, keyword filtering, and hybrid retrieval.\n\n\`\`\`python\ndef bigrams(words: list[str]) -> list[tuple[str, str]]:\n    return list(zip(words, words[1:]))\n\nprint(bigrams(["python", "is", "fast"]))\n\`\`\``,
        explanation: '`zip(words, words[1:])` generates adjacent word pairs cleanly in one line.',
        mental_model: 'N-grams capture local word order without heavy neural models.'
      },
      micro2: {
        content: `### TF-IDF (Term Frequency - Inverse Document Frequency)\n\nTF-IDF scores words that appear **frequently in one document** (high TF) but **rarely across the corpus** (high IDF), filtering out common filler words automatically.\n\n\`\`\`python\nimport math\n# idf = log(N / df)\nprint(round(math.log(100 / 5), 2))  # rare word gets higher weight\n\`\`\``,
        explanation: 'TF-IDF remains the backbone of BM25/lexical search in production RAG systems.',
        mental_model: 'TF = importance in this doc; IDF = uniqueness across all docs.'
      },
      mcqs: [
        { prompt: 'Why does TF-IDF downweight words like `"the"` and `"is"` automatically?', options: ['They appear in almost every document, giving them a low Inverse Document Frequency (IDF)', 'They are shorter than 4 letters', 'Python skips stopwords', 'They have high TF'], correct_answer: 'They appear in almost every document, giving them a low Inverse Document Frequency (IDF)', explanation: 'When `df ≈ N`, `log(N / df) ≈ 0`.' },
        { prompt: 'What are the bigrams of `["learn", "python", "now"]`?', options: ['[("learn", "python"), ("python", "now")]', '[("learn", "now")]', '["learn", "python", "now"]', '[("now", "python")]'], correct_answer: '[("learn", "python"), ("python", "now")]', explanation: 'Bigrams are contiguous 2-word windows.' },
        { prompt: 'What is Named Entity Recognition (NER)?', options: ['Identifying and classifying spans like Person, Organization, Location, or Date in text', 'Translating English to French', 'Counting characters', 'Compressing JSON'], correct_answer: 'Identifying and classifying spans like Person, Organization, Location, or Date in text', explanation: 'NER extracts structured entities from unstructured text.' }
      ],
      preds: [
        { code: 'words = "a b c d".split()\nprint(len(list(zip(words, words[1:]))))', options: ['3', '4', '2', '1'], correct_answer: '3', explanation: '4 words produce `4 - 1 = 3` bigrams.' },
        { code: 'stopwords = {"the", "a", "is"}\ntokens = ["the", "code", "is", "clean"]\nprint([t for t in tokens if t not in stopwords])', options: ["['code', 'clean']", "['the', 'is']", "['code', 'is', 'clean']", '[]'], correct_answer: "['code', 'clean']", explanation: 'Stopword filtering removes `"the"` and `"is"`.' }
      ],
      blanks: [
        { prompt: 'Generate n-grams of size `n` using a sliding window over `words`:\n`[tuple(words[i : i + n]) for i in range(len(words) - ___ + 1)]`', correct_answer: 'n', accepted_answers: ['n'], explanation: 'There are `len(words) - n + 1` contiguous n-grams.' },
        { prompt: 'In TF-IDF, IDF stands for Inverse ___ Frequency.', correct_answer: 'Document', accepted_answers: ['Document', 'document'], explanation: 'IDF measures rarity across documents.' }
      ],
      orders: [
        { prompt: 'Order the steps of a text preprocessing pipeline:', options: ['Remove stopwords', 'Lowercase & strip punctuation', 'Tokenize into words'], correct_answer: ['Lowercase & strip punctuation', 'Tokenize into words', 'Remove stopwords'], explanation: 'Normalize text -> split into tokens -> filter stopwords.' },
        { prompt: 'Order the lines to compute Term Frequency (TF):', options: ['tf = count / len(doc_tokens)', 'count = doc_tokens.count(term)', 'print(tf)'], correct_answer: ['count = doc_tokens.count(term)', 'tf = count / len(doc_tokens)', 'print(tf)'], explanation: 'Count occurrences before dividing by document length.' }
      ],
      fixes: [
        { prompt: 'Fix `ngrams(words, n)` so it returns `[]` when `n <= 0` or `n > len(words)`.', starter_code: 'def ngrams(words: list, n: int) -> list:\n    return [tuple(words[i:i+n]) for i in range(len(words) - n + 1)]\n', solution_code: 'def ngrams(words: list, n: int) -> list:\n    if n <= 0 or n > len(words): return []\n    return [tuple(words[i:i+n]) for i in range(len(words) - n + 1)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert ngrams(["a"], 3) == [] and ngrams(["a", "b", "c"], 2) == [("a", "b"), ("b", "c")]', description: 'Handle n > len(words)' }], explanation: 'Guard `n <= 0 or n > len(words)`.' },
        { prompt: 'Fix `clean_tokens(text, stopwords)` so punctuation like `","` and `"."` is stripped before checking stopwords.', starter_code: 'def clean_tokens(text: str, stopwords: set) -> list:\n    return [w for w in text.lower().split() if w not in stopwords]\n', solution_code: 'def clean_tokens(text: str, stopwords: set) -> list:\n    tokens = [w.strip(".,!?;:") for w in text.lower().split()]\n    return [t for t in tokens if t and t not in stopwords]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert clean_tokens("Hello, the world.", {"the"}) == ["hello", "world"]', description: 'Strip punctuation' }], explanation: 'Strip punctuation from each word before stopword filtering.' }
      ],
      writes: [
        { prompt: 'Write `compute_tf(tokens: list[str]) -> dict[str, float]` mapping each token to `count / len(tokens)` rounded to 4 decimals.', starter_code: 'def compute_tf(tokens: list) -> dict:\n    pass\n', solution_code: 'def compute_tf(tokens: list) -> dict:\n    if not tokens: return {}\n    n = len(tokens)\n    return {t: round(tokens.count(t) / n, 4) for t in set(tokens)}\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert compute_tf(["ai", "py", "ai", "ml"]) == {"ai": 0.5, "py": 0.25, "ml": 0.25}', description: 'Compute term frequencies' }], explanation: 'Divide each unique token count by `len(tokens)`.' },
        { prompt: 'Write `jaccard_similarity(text_a: str, text_b: str) -> float` over lowercased word sets rounded to 4 decimals.', starter_code: 'def jaccard_similarity(text_a: str, text_b: str) -> float:\n    pass\n', solution_code: 'def jaccard_similarity(text_a: str, text_b: str) -> float:\n    a, b = set(text_a.lower().split()), set(text_b.lower().split())\n    if not a and not b: return 1.0\n    return round(len(a & b) / len(a | b), 4)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert jaccard_similarity("fast python code", "python code") == 0.6667', description: 'Jaccard text similarity' }], explanation: 'Compute `|A ∩ B| / |A ∪ B|`.' },
        { prompt: 'Write `simple_sentiment(text: str, pos: set[str], neg: set[str]) -> str` returning `"positive"`, `"negative"`, or `"neutral"`.', starter_code: 'def simple_sentiment(text: str, pos: set, neg: set) -> str:\n    pass\n', solution_code: 'def simple_sentiment(text: str, pos: set, neg: set) -> str:\n    words = [w.strip(".,!?") for w in text.lower().split()]\n    score = sum(1 for w in words if w in pos) - sum(1 for w in words if w in neg)\n    if score > 0: return "positive"\n    if score < 0: return "negative"\n    return "neutral"\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert simple_sentiment("Great fast app!", {"great", "fast"}, {"slow"}) == "positive"', description: 'Lexicon sentiment classifier' }], explanation: 'Sum positive hits minus negative hits.' }
      ]
    }
  ),

  makeLesson(50, 'Modern AI: Transformers, LLMs & RAG', '50.4', 'Computer Vision Inference & Transfer Learning', 'computer_vision_inference', 'ai_cv', ['50.3'],
    ['Understand image preprocessing (resize, normalize, channel-first NCHW)', 'Compute Intersection over Union (IoU) for object detection', 'Apply Transfer Learning (freezing backbone, fine-tuning head)', 'Implement IoU and Non-Maximum Suppression helpers in Python'],
    {
      micro1: {
        content: `### Object Detection & IoU\n\nObject detectors output bounding boxes \`[x1, y1, x2, y2]\`. **Intersection over Union (IoU)** measures box overlap in \`[0, 1]\`—typically \`IoU >= 0.5\` counts as a match.\n\n\`\`\`python\n# IoU = area(A ∩ B) / area(A ∪ B)\nprint("IoU = 1.0 means identical boxes.")\n\`\`\``,
        explanation: 'IoU is the universal metric for object detection and image segmentation.',
        mental_model: 'IoU = overlap area divided by combined footprint area.'
      },
      micro2: {
        content: `### Transfer Learning\n\nInstead of training a Vision model from scratch on 1,000 images, take a pretrained backbone (e.g. ResNet/ViT), **freeze** early feature extractors, and train only the new classification head.\n\n\`\`\`python\n# Freeze backbone: for p in model.backbone.parameters(): p.requires_grad = False\nprint("Transfer learning converges fast on small datasets.")\n\`\`\``,
        explanation: 'Pretrained backbones already know edges, textures, and shapes.',
        mental_model: 'Transfer learning hires an experienced photographer and only teaches them your specific product catalog.'
      },
      mcqs: [
        { prompt: 'In PyTorch, what is the standard 4D tensor layout for a batch of RGB images?', options: ['(N, C, H, W) — Batch, Channels, Height, Width', '(H, W, C, N)', '(C, N, W, H)', '(N, H, W)'], correct_answer: '(N, C, H, W) — Batch, Channels, Height, Width', explanation: 'PyTorch `Conv2d` expects channel-first `(Batch, 3, Height, Width)` tensors.' },
        { prompt: 'What does `IoU = 0.0` mean for two bounding boxes?', options: ['They have zero overlap', 'They are identical', 'One is inside the other', 'They have negative area'], correct_answer: 'They have zero overlap', explanation: 'Zero intersection area yields `IoU = 0.0`.' },
        { prompt: 'Why do we freeze early backbone weights during Transfer Learning on a small dataset?', options: ['Prevents overfitting and preserves general visual features like edges/textures', 'Makes images black and white', 'Increases parameter count', 'Disables GPU'], correct_answer: 'Prevents overfitting and preserves general visual features like edges/textures', explanation: 'Only the task-specific head needs to adapt.' }
      ],
      preds: [
        { code: 'box = [10, 20, 50, 80]\narea = (box[2] - box[0]) * (box[3] - box[1])\nprint(area)', options: ['2400', '60', '4000', '100'], correct_answer: '2400', explanation: 'Width `40` times height `60` = `2400`.' },
        { code: 'pixel = 255\nprint(round(pixel / 255.0, 1))', options: ['1.0', '255.0', '0.0', '0.5'], correct_answer: '1.0', explanation: 'Normalizing uint8 pixels `[0, 255]` to `[0.0, 1.0]` divides by `255.0`.' }
      ],
      blanks: [
        { prompt: 'Object detection overlap is measured by Intersection over ___ (`IoU`).', correct_answer: 'Union', accepted_answers: ['Union', 'union'], explanation: 'IoU = `area(intersection) / area(union)`.' },
        { prompt: 'Non-Maximum ___ (`NMS`) removes duplicate overlapping bounding boxes for the same object.', correct_answer: 'Suppression', accepted_answers: ['Suppression', 'suppression'], explanation: 'NMS keeps the highest-confidence box and suppresses overlapping duplicates.' }
      ],
      orders: [
        { prompt: 'Order the CV inference preprocessing steps:', options: ['Normalize pixel values to [0, 1] or ImageNet mean/std', 'Resize image to model input size', 'Transpose HWC -> CHW and add batch dim'], correct_answer: ['Resize image to model input size', 'Normalize pixel values to [0, 1] or ImageNet mean/std', 'Transpose HWC -> CHW and add batch dim'], explanation: 'Resize -> normalize -> permute to NCHW.' },
        { prompt: 'Order the steps of Transfer Learning:', options: ['Train classification head on your dataset', 'Load pretrained backbone', 'Freeze backbone parameters'], correct_answer: ['Load pretrained backbone', 'Freeze backbone parameters', 'Train classification head on your dataset'], explanation: 'Load pretrained -> freeze -> train head.' }
      ],
      fixes: [
        { prompt: 'Fix `box_area(box)` for `[x1, y1, x2, y2]` so inverted boxes return `0` instead of negative area.', starter_code: 'def box_area(box: list) -> float:\n    return (box[2] - box[0]) * (box[3] - box[1])\n', solution_code: 'def box_area(box: list) -> float:\n    return max(0, box[2] - box[0]) * max(0, box[3] - box[1])\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert box_area([10, 10, 5, 20]) == 0 and box_area([0, 0, 10, 20]) == 200', description: 'Clamp width and height >= 0' }], explanation: 'Clamp width and height with `max(0, ...)`.' },
        { prompt: 'Fix `normalize_pixels(pixels)` so it divides by `255.0` rather than `256`.', starter_code: 'def normalize_pixels(pixels: list) -> list:\n    return [p / 256.0 for p in pixels]\n', solution_code: 'def normalize_pixels(pixels: list) -> list:\n    return [round(p / 255.0, 4) for p in pixels]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert normalize_pixels([0, 255]) == [0.0, 1.0]', description: 'Scale 0..255 to 0..1' }], explanation: '8-bit pixels peak at `255`.' }
      ],
      writes: [
        { prompt: 'Write `compute_iou(box_a: list[float], box_b: list[float]) -> float` for `[x1, y1, x2, y2]` boxes rounded to 4 decimals.', starter_code: 'def compute_iou(box_a: list, box_b: list) -> float:\n    pass\n', solution_code: 'def compute_iou(box_a: list, box_b: list) -> float:\n    ix1, iy1 = max(box_a[0], box_b[0]), max(box_a[1], box_b[1])\n    ix2, iy2 = min(box_a[2], box_b[2]), min(box_a[3], box_b[3])\n    inter = max(0, ix2 - ix1) * max(0, iy2 - iy1)\n    area_a = max(0, box_a[2] - box_a[0]) * max(0, box_a[3] - box_a[1])\n    area_b = max(0, box_b[2] - box_b[0]) * max(0, box_b[3] - box_b[1])\n    union = area_a + area_b - inter\n    return round(inter / union, 4) if union > 0 else 0.0\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert compute_iou([0, 0, 2, 2], [1, 1, 3, 3]) == 0.1429 and compute_iou([0, 0, 2, 2], [0, 0, 2, 2]) == 1.0', description: 'Compute bounding box IoU' }], explanation: 'Find intersection rectangle, subtract from sum of areas for union, and divide.' },
        { prompt: 'Write `filter_detections(dets: list[dict], min_conf: float) -> list[dict]` keeping detections with `score >= min_conf` sorted by descending score.', starter_code: 'def filter_detections(dets: list, min_conf: float) -> list:\n    pass\n', solution_code: 'def filter_detections(dets: list, min_conf: float) -> list:\n    return sorted([d for d in dets if d["score"] >= min_conf], key=lambda d: d["score"], reverse=True)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert filter_detections([{"score": 0.4}, {"score": 0.9}, {"score": 0.7}], 0.5) == [{"score": 0.9}, {"score": 0.7}]', description: 'Filter and sort detections' }], explanation: 'Filter by threshold and sort descending by confidence.' },
        { prompt: 'Write `hwc_to_chw_shape(shape: tuple[int, int, int]) -> tuple[int, int, int]`.', starter_code: 'def hwc_to_chw_shape(shape: tuple) -> tuple:\n    pass\n', solution_code: 'def hwc_to_chw_shape(shape: tuple) -> tuple:\n    h, w, c = shape\n    return (c, h, w)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert hwc_to_chw_shape((224, 224, 3)) == (3, 224, 224)', description: 'HWC to CHW shape conversion' }], explanation: 'Move channels to the front.' }
      ]
    }
  ),

  makeLesson(50, 'Modern AI: Transformers, LLMs & RAG', '50.5', 'LLM Fundamentals & Prompt Engineering', 'llm_fundamentals_prompting', 'ai_llm', ['50.4'],
    ['Understand autoregressive next-token prediction and KV caching', 'Control sampling with Temperature, Top-K, and Top-P', 'Design structured JSON outputs and system prompts', 'Implement temperature scaling and token budget managers in Python'],
    {
      micro1: {
        content: `### Temperature & Sampling\n\nLLMs predict a probability distribution over the next token. **Temperature** \`T\` scales logits before softmax: \`T < 1\` sharpens (deterministic/factual), \`T > 1\` flattens (creative/random), \`T = 0\` is greedy \`argmax\`.\n\n\`\`\`python\nlogits = [2.0, 1.0]\nT = 0.5\nscaled = [l / T for l in logits]\nprint(scaled)  # [4.0, 2.0] -> sharper gap!\n\`\`\``,
        explanation: 'Dividing logits by `T < 1` widens the gap between top tokens, making outputs more focused.',
        mental_model: 'Temperature is a creativity dial: low = precise & repeatable, high = exploratory & diverse.'
      },
      micro2: {
        content: `### Context Windows & Structured Outputs\n\nEvery LLM has a finite **context window** (input + output tokens). Enforcing JSON schemas and trimming conversation history keeps AI apps fast and reliable.\n\n\`\`\`python\nmsgs = [{"role": "user", "tokens": 100}, {"role": "assistant", "tokens": 150}]\nprint(sum(m["tokens"] for m in msgs))\n\`\`\``,
        explanation: 'Budgeting tokens prevents context-overflow errors and reduces API latency/cost.',
        mental_model: 'The context window is the LLM\'s working RAM—never let it overflow.'
      },
      mcqs: [
        { prompt: 'Which sampling setting makes an LLM output most deterministic for code generation or extraction?', options: ['Temperature = 0.0 (greedy decoding)', 'Temperature = 2.0', 'Top-K = 1000', 'Random seed = None'], correct_answer: 'Temperature = 0.0 (greedy decoding)', explanation: 'Greedy decoding always picks the highest-probability next token.' },
        { prompt: 'What does Top-P (nucleus) sampling do?', options: ['Samples only from the smallest set of top tokens whose cumulative probability >= P', 'Picks the P-th token', 'Doubles context length', 'Removes system prompts'], correct_answer: 'Samples only from the smallest set of top tokens whose cumulative probability >= P', explanation: 'Top-P dynamically adapts the candidate pool size based on model confidence.' },
        { prompt: 'Why do LLM inference engines use a **KV Cache**?', options: ['Caches previously computed Key/Value tensors so autoregressive decoding doesn\'t recompute past tokens', 'Stores user passwords', 'Compresses images', 'Replaces tokenization'], correct_answer: 'Caches previously computed Key/Value tensors so autoregressive decoding doesn\'t recompute past tokens', explanation: 'KV caching turns O(N^2) per-token generation into O(N).' }
      ],
      preds: [
        { code: 'logits = [3.0, 1.0]\nT = 0.5\nprint([l / T for l in logits])', options: ['[6.0, 2.0]', '[1.5, 0.5]', '[3.0, 1.0]', '[3.5, 1.5]'], correct_answer: '[6.0, 2.0]', explanation: 'Dividing by `0.5` doubles the logits and widens their difference.' },
        { code: 'probs = [0.6, 0.25, 0.1, 0.05]\n# Top-P with p=0.80\nprint(probs[0] + probs[1])', options: ['0.85', '0.6', '0.95', '1.0'], correct_answer: '0.85', explanation: 'The top 2 tokens already reach `0.85 >= 0.80`, so tokens 3 and 4 are pruned.' }
      ],
      blanks: [
        { prompt: 'Setting ___ to `0.0` makes LLM decoding greedy and deterministic.', correct_answer: 'temperature', accepted_answers: ['temperature'], explanation: 'Temperature controls logit sharpness before softmax.' },
        { prompt: 'LLMs generate text one token at a time in an ___ loop.', correct_answer: 'autoregressive', accepted_answers: ['autoregressive'], explanation: 'Each generated token is appended to the context to predict the next.' }
      ],
      orders: [
        { prompt: 'Order the steps of LLM next-token sampling:', options: ['Sample token ID from filtered distribution', 'Compute logits from Transformer', 'Apply temperature scaling & Top-P filtering'], correct_answer: ['Compute logits from Transformer', 'Apply temperature scaling & Top-P filtering', 'Sample token ID from filtered distribution'], explanation: 'Logits -> scale & filter -> sample.' },
        { prompt: 'Order the lines to trim chat history to a token budget:', options: ['while sum(m["tokens"] for m in msgs) > budget: msgs.pop(0)', 'print(msgs)'], correct_answer: ['while sum(m["tokens"] for m in msgs) > budget: msgs.pop(0)', 'print(msgs)'], explanation: 'Evict oldest messages until total tokens fit `budget`.' }
      ],
      fixes: [
        { prompt: 'Fix `apply_temperature(logits, temp)` so `temp == 0` returns greedy one-hot `[1.0 if max else 0.0]` instead of `ZeroDivisionError`.', starter_code: 'import math\ndef apply_temperature(logits: list, temp: float) -> list:\n    scaled = [l / temp for l in logits]\n    m = max(scaled)\n    exps = [math.exp(s - m) for s in scaled]\n    return [round(e / sum(exps), 4) for e in exps]\n', solution_code: 'import math\ndef apply_temperature(logits: list, temp: float) -> list:\n    if temp <= 0:\n        best = logits.index(max(logits))\n        return [1.0 if i == best else 0.0 for i in range(len(logits))]\n    scaled = [l / temp for l in logits]\n    m = max(scaled)\n    exps = [math.exp(s - m) for s in scaled]\n    return [round(e / sum(exps), 4) for e in exps]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert apply_temperature([1.0, 5.0, 2.0], 0.0) == [0.0, 1.0, 0.0]', description: 'Handle temp=0 greedy decoding' }], explanation: 'When `temp <= 0`, return `1.0` for the argmax index.' },
        { prompt: 'Fix `trim_history(messages, max_tokens)` so the system message at index 0 is preserved while older user/assistant messages are dropped.', starter_code: 'def trim_history(messages: list, max_tokens: int) -> list:\n    msgs = list(messages)\n    while sum(m["tokens"] for m in msgs) > max_tokens:\n        msgs.pop(0)\n    return msgs\n', solution_code: 'def trim_history(messages: list, max_tokens: int) -> list:\n    msgs = list(messages)\n    while len(msgs) > 1 and sum(m["tokens"] for m in msgs) > max_tokens:\n        msgs.pop(1)\n    return msgs\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert trim_history([{"role": "system", "tokens": 10}, {"role": "user", "tokens": 50}, {"role": "user", "tokens": 20}], 35) == [{"role": "system", "tokens": 10}, {"role": "user", "tokens": 20}]', description: 'Preserve system prompt at index 0' }], explanation: 'Pop index `1` instead of `0` so the system prompt remains intact.' }
      ],
      writes: [
        { prompt: 'Write `top_p_filter(probs: list[float], p: float) -> list[int]` returning indices of the highest-probability tokens needed to reach cumulative probability `>= p`.', starter_code: 'def top_p_filter(probs: list, p: float) -> list:\n    pass\n', solution_code: 'def top_p_filter(probs: list, p: float) -> list:\n    ranked = sorted(range(len(probs)), key=lambda i: probs[i], reverse=True)\n    kept, cum = [], 0.0\n    for idx in ranked:\n        kept.append(idx)\n        cum += probs[idx]\n        if cum >= p:\n            break\n    return kept\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert top_p_filter([0.1, 0.6, 0.25, 0.05], 0.8) == [1, 2]', description: 'Nucleus Top-P token selection' }], explanation: 'Sort indices by descending probability and accumulate until `cum >= p`.' },
        { prompt: 'Write `estimate_cost(input_tokens: int, output_tokens: int, in_per_1m: float, out_per_1m: float) -> float` rounded to 6 decimals.', starter_code: 'def estimate_cost(input_tokens: int, output_tokens: int, in_per_1m: float, out_per_1m: float) -> float:\n    pass\n', solution_code: 'def estimate_cost(input_tokens: int, output_tokens: int, in_per_1m: float, out_per_1m: float) -> float:\n    return round((input_tokens * in_per_1m + output_tokens * out_per_1m) / 1_000_000, 6)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert estimate_cost(500_000, 100_000, 1.0, 3.0) == 0.8', description: 'Estimate LLM API cost' }], explanation: 'Scale token counts by per-million pricing.' },
        { prompt: 'Write `extract_json_block(text: str) -> dict | None` stripping optional ```json ... ``` fences and parsing JSON.', starter_code: 'import json\n\ndef extract_json_block(text: str):\n    pass\n', solution_code: 'import json\n\ndef extract_json_block(text: str):\n    s = text.strip()\n    if s.startswith("```"):\n        lines = s.splitlines()\n        s = "\\n".join(lines[1:-1] if lines[-1].strip() == "```" else lines[1:])\n    try:\n        return json.loads(s)\n    except Exception:\n        return None\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert extract_json_block("```json\\n{\\"ok\\": true}\\n```") == {"ok": True}', description: 'Parse fenced LLM JSON output' }], explanation: 'Strip markdown code fences before `json.loads`.' }
      ]
    }
  ),

  makeLesson(50, 'Modern AI: Transformers, LLMs & RAG', '50.6', 'Fine-Tuning, LoRA & Model Inference', 'fine_tuning_lora_inference', 'ai_finetuning', ['50.5'],
    ['Compare Prompting vs RAG vs Fine-Tuning', 'Understand Parameter-Efficient Fine-Tuning (LoRA)', 'Quantize models (FP16/INT8/INT4) to fit GPU memory', 'Implement LoRA low-rank delta and quantization helpers in Python'],
    {
      micro1: {
        content: `### LoRA (Low-Rank Adaptation)\n\nFine-tuning a 70B model updates all 70B weights. **LoRA** freezes the pretrained matrix \`W (d x d)\` and learns two tiny low-rank matrices \`A (d x r)\` and \`B (r x d)\` where \`r << d\`, reducing trainable params by **>99%**!\n\n\`\`\`python\nd, r = 4096, 16\nfull = d * d\nlora = 2 * d * r\nprint(round(lora / full * 100, 2), "% trainable")\n\`\`\``,
        explanation: 'LoRA adapters are tiny (a few MB) and can be swapped at inference time for different tasks.',
        mental_model: 'Instead of rewriting the whole encyclopedia (full fine-tune), LoRA attaches a small sticky-note delta `B @ A`.'
      },
      micro2: {
        content: `### Quantization & VRAM Math\n\nStoring weights in **INT8 (1 byte)** or **INT4 (0.5 bytes)** instead of **FP32 (4 bytes)** cuts GPU memory 4x–8x.\n\n\`\`\`python\nparams_b = 7  # 7 billion parameters\nfp16_gb = params_b * 2\nint4_gb = params_b * 0.5\nprint(fp16_gb, int4_gb)\n\`\`\``,
        explanation: 'Quantization lets large open-weight models run on consumer GPUs.',
        mental_model: 'Quantization trades tiny numerical precision for massive memory and bandwidth savings.'
      },
      mcqs: [
        { prompt: 'How does LoRA reduce the memory and compute cost of fine-tuning an LLM?', options: ['Freezes base weights `W` and trains small low-rank adapter matrices `A` and `B` (`r << d`)', 'Deletes 90% of layers', 'Trains only on 1 word', 'Converts Python to C++'], correct_answer: 'Freezes base weights `W` and trains small low-rank adapter matrices `A` and `B` (`r << d`)', explanation: 'Optimizer states only need to be stored for the tiny `A` and `B` adapters.' },
        { prompt: 'When should you choose **RAG** over **Fine-Tuning**?', options: ['When the model needs up-to-date, private, or cited facts that change frequently', 'When you want to change the model\'s speaking style only', 'When you have no documents', 'Never'], correct_answer: 'When the model needs up-to-date, private, or cited facts that change frequently', explanation: 'RAG injects fresh knowledge at query time; fine-tuning teaches behavior/format/domain style.' },
        { prompt: 'Approximately how much VRAM do 8B model weights alone take in FP16 (2 bytes/param)?', options: ['~16 GB', '~2 GB', '~64 GB', '~512 MB'], correct_answer: '~16 GB', explanation: '`8 * 10^9 * 2 bytes ≈ 16 GB`.' }
      ],
      preds: [
        { code: 'd, r = 1000, 8\nprint(2 * d * r)', options: ['16000', '1000000', '8000', '1008'], correct_answer: '16000', explanation: 'Two `(1000, 8)` matrices have `16,000` params vs `1,000,000` in full rank.' },
        { code: 'params_billions = 14\nprint(params_billions * 0.5)  # INT4 GB', options: ['7.0', '28.0', '14.0', '56.0'], correct_answer: '7.0', explanation: 'INT4 uses 0.5 bytes per parameter, so 14B ≈ 7.0 GB.' }
      ],
      blanks: [
        { prompt: 'LoRA stands for Low-___ Adaptation.', correct_answer: 'Rank', accepted_answers: ['Rank', 'rank'], explanation: 'Low-rank matrix factorization `B @ A` approximates weight updates.' },
        { prompt: 'Reducing weight precision from FP16 to INT4 is called ___.', correct_answer: 'quantization', accepted_answers: ['quantization'], explanation: 'Quantization maps high-precision floats to compact integers.' }
      ],
      orders: [
        { prompt: 'Order the decision ladder for customizing an LLM (simplest/cheapest first):', options: ['Full Fine-Tuning', 'Prompt Engineering / Few-Shot', 'RAG (Retrieval-Augmented Generation)', 'LoRA Fine-Tuning'], correct_answer: ['Prompt Engineering / Few-Shot', 'RAG (Retrieval-Augmented Generation)', 'LoRA Fine-Tuning', 'Full Fine-Tuning'], explanation: 'Start with prompting -> add RAG for knowledge -> LoRA for behavior -> full fine-tune last.' },
        { prompt: 'Order the lines to compute quantized VRAM in GB:', options: ['gb = (params * bytes_per_param) / (1024**3)', 'print(round(gb, 2))'], correct_answer: ['gb = (params * bytes_per_param) / (1024**3)', 'print(round(gb, 2))'], explanation: 'Compute bytes divided by GiB, then print.' }
      ],
      fixes: [
        { prompt: 'Fix `lora_param_count(in_d, out_d, rank)` so it computes `(in_d * rank) + (rank * out_d)`.', starter_code: 'def lora_param_count(in_d: int, out_d: int, rank: int) -> int:\n    return in_d * out_d\n', solution_code: 'def lora_param_count(in_d: int, out_d: int, rank: int) -> int:\n    return (in_d * rank) + (rank * out_d)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert lora_param_count(512, 512, 8) == 8192', description: 'LoRA A + B parameter count' }], explanation: 'LoRA replaces `in_d * out_d` with `A (in_d x rank)` and `B (rank x out_d)`.' },
        { prompt: 'Fix `quantize_int8(x, scale)` so values clamp cleanly to `[-127, 127]`.', starter_code: 'def quantize_int8(x: float, scale: float) -> int:\n    return round(x / scale)\n', solution_code: 'def quantize_int8(x: float, scale: float) -> int:\n    return max(-127, min(127, round(x / scale)))\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert quantize_int8(500.0, 1.0) == 127 and quantize_int8(-500.0, 1.0) == -127', description: 'Clamp symmetric INT8' }], explanation: 'Clamp quantized integer to `[-127, 127]`.' }
      ],
      writes: [
        { prompt: 'Write `lora_forward(W: list[list[float]], delta: list[list[float]], x: list[float], alpha: float, rank: int) -> list[float]` computing `(W + (alpha/rank)*delta) @ x`.', starter_code: 'def lora_forward(W: list, delta: list, x: list, alpha: float, rank: int) -> list:\n    pass\n', solution_code: 'def lora_forward(W: list, delta: list, x: list, alpha: float, rank: int) -> list:\n    scale = alpha / rank\n    out = []\n    for w_row, d_row in zip(W, delta):\n        val = sum((wi + scale * di) * xi for wi, di, xi in zip(w_row, d_row, x))\n        out.append(round(val, 4))\n    return out\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert lora_forward([[1, 0], [0, 1]], [[2, 0], [0, 2]], [3, 4], 4.0, 8) == [6.0, 8.0]', description: 'LoRA scaled forward pass' }], explanation: 'Scale `delta` by `alpha / rank` and add to base `W`.' },
        { prompt: 'Write `estimate_vram_gb(params_billions: float, bits: int) -> float` including 20% KV-cache overhead.', starter_code: 'def estimate_vram_gb(params_billions: float, bits: int) -> float:\n    pass\n', solution_code: 'def estimate_vram_gb(params_billions: float, bits: int) -> float:\n    bytes_per_param = bits / 8.0\n    return round(params_billions * bytes_per_param * 1.2, 2)\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert estimate_vram_gb(7.0, 16) == 16.8 and estimate_vram_gb(7.0, 4) == 4.2', description: 'Estimate model VRAM' }], explanation: 'Multiply `params_billions * (bits / 8) * 1.2`.' },
        { prompt: 'Write `choose_customization(needs_fresh_facts: bool, needs_style_change: bool) -> str` returning `"RAG"`, `"LoRA"`, or `"Prompting"`.', starter_code: 'def choose_customization(needs_fresh_facts: bool, needs_style_change: bool) -> str:\n    pass\n', solution_code: 'def choose_customization(needs_fresh_facts: bool, needs_style_change: bool) -> str:\n    if needs_fresh_facts:\n        return "RAG"\n    if needs_style_change:\n        return "LoRA"\n    return "Prompting"\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert choose_customization(True, False) == "RAG" and choose_customization(False, True) == "LoRA"', description: 'Select LLM customization strategy' }], explanation: 'Use RAG for fresh knowledge and LoRA for style/domain adaptation.' }
      ]
    }
  ),

  makeLesson(50, 'Modern AI: Transformers, LLMs & RAG', '50.7', 'Retrieval-Augmented Generation (RAG) & AI Apps', 'rag_and_ai_apps', 'ai_rag', ['50.6'],
    ['Design end-to-end RAG pipelines (Chunk -> Embed -> Index -> Retrieve -> Generate)', 'Implement overlapping text chunking', 'Build a vector similarity retriever and grounded prompt builder', 'Evaluate RAG faithfulness and prevent hallucinations'],
    {
      micro1: {
        content: `### How RAG Works\n\n**Retrieval-Augmented Generation (RAG)** grounds an LLM in your own documents:\n1. **Chunk** documents with overlap.\n2. **Embed** chunks into a vector store.\n3. **Retrieve** top-K relevant chunks for a user query.\n4. **Generate** an answer citing only retrieved context.\n\n\`\`\`python\ndef chunk_words(words: list[str], size: int, overlap: int) -> list[list[str]]:\n    step = size - overlap\n    return [words[i:i+size] for i in range(0, len(words), step)]\n\nprint(chunk_words(["a","b","c","d","e"], 3, 1))\n\`\`\``,
        explanation: 'Chunk overlap prevents splitting a key sentence across chunk boundaries.',
        mental_model: 'RAG is an open-book exam: look up the exact textbook pages first, then answer with citations.'
      },
      micro2: {
        content: `### Hybrid Search & Grounding\n\nCombining **dense vector similarity** with **keyword matching (BM25)** catches both semantic synonyms and exact IDs/error codes. Always instruct the LLM: *"If the context does not contain the answer, say you don't know."*\n\n\`\`\`python\ndef build_rag_prompt(query: str, chunks: list[str]) -> str:\n    ctx = "\\n---\\n".join(chunks)\n    return f"Context:\\n{ctx}\\n\\nQuestion: {query}"\n\`\`\``,
        explanation: 'Explicit grounding instructions drastically reduce LLM hallucinations.',
        mental_model: 'Retrieval quality is the ceiling of RAG quality—garbage retrieved = garbage generated.'
      },
      mcqs: [
        { prompt: 'Why do RAG chunkers include `chunk_overlap` (e.g., 50 tokens) between adjacent chunks?', options: ['To preserve context for sentences/ideas that span a chunk boundary', 'To double storage costs', 'To slow down retrieval', 'To remove punctuation'], correct_answer: 'To preserve context for sentences/ideas that span a chunk boundary', explanation: 'Overlap ensures facts near edges aren\'t severed in half.' },
        { prompt: 'What is the primary purpose of RAG in enterprise AI applications?', options: ['Ground LLM answers in up-to-date, private, verifiable documents to reduce hallucinations', 'Train a new LLM from scratch', 'Replace Python with SQL', 'Increase temperature to 2.0'], correct_answer: 'Ground LLM answers in up-to-date, private, verifiable documents to reduce hallucinations', explanation: 'RAG supplies dynamic, citable context at inference time.' },
        { prompt: 'Why does "Hybrid Search" combine vector embeddings with BM25 keyword search?', options: ['Vectors capture semantic meaning while keywords match exact part numbers, names, and error codes', 'BM25 runs on GPUs only', 'Vectors cannot encode English', 'It skips chunking'], correct_answer: 'Vectors capture semantic meaning while keywords match exact part numbers, names, and error codes', explanation: 'Dense embeddings sometimes miss exact alphanumeric identifiers; hybrid search gets both.' }
      ],
      preds: [
        { code: 'words = [1, 2, 3, 4, 5]\nsize, overlap = 3, 1\nstep = size - overlap\nprint([words[i:i+size] for i in range(0, len(words), step)])', options: ['[[1, 2, 3], [3, 4, 5], [5]]', '[[1, 2, 3], [4, 5]]', '[[1, 2], [3, 4], [5]]', 'IndexError'], correct_answer: '[[1, 2, 3], [3, 4, 5], [5]]', explanation: 'Step `2` starts windows at indices `0, 2, 4`.' },
        { code: 'docs = [("d1", 0.92), ("d2", 0.45), ("d3", 0.88)]\ntop2 = sorted(docs, key=lambda x: x[1], reverse=True)[:2]\nprint([d[0] for d in top2])', options: ["['d1', 'd3']", "['d1', 'd2']", "['d3', 'd2']", "['d2']"], correct_answer: "['d1', 'd3']", explanation: 'Sorting by descending similarity selects `d1` (0.92) and `d3` (0.88).' }
      ],
      blanks: [
        { prompt: 'In RAG, retrieve the top-___ most similar document chunks to inject into the prompt.', correct_answer: 'K', accepted_answers: ['K', 'k'], explanation: 'Top-K retrieval bounds context size while maximizing relevance.' },
        { prompt: 'When `overlap >= chunk_size`, step size `chunk_size - overlap` is `<= 0` and causes an ___ loop.', correct_answer: 'infinite', accepted_answers: ['infinite'], explanation: 'Always enforce `overlap < chunk_size`.' }
      ],
      orders: [
        { prompt: 'Order the end-to-end RAG query pipeline:', options: ['Generate grounded response with LLM', 'Embed user query', 'Retrieve top-K matching chunks', 'Construct prompt with retrieved context'], correct_answer: ['Embed user query', 'Retrieve top-K matching chunks', 'Construct prompt with retrieved context', 'Generate grounded response with LLM'], explanation: 'Embed query -> retrieve chunks -> assemble prompt -> generate.' },
        { prompt: 'Order the document ingestion steps:', options: ['Store vectors in index', 'Split document into overlapping chunks', 'Compute chunk embeddings'], correct_answer: ['Split document into overlapping chunks', 'Compute chunk embeddings', 'Store vectors in index'], explanation: 'Chunk -> embed -> index.' }
      ],
      fixes: [
        { prompt: 'Fix `chunk_text(words, size, overlap)` so `overlap >= size` raises `ValueError` instead of infinite looping.', starter_code: 'def chunk_text(words: list, size: int, overlap: int) -> list:\n    step = size - overlap\n    return [" ".join(words[i:i+size]) for i in range(0, len(words), step)]\n', solution_code: 'def chunk_text(words: list, size: int, overlap: int) -> list:\n    if size <= 0 or overlap < 0 or overlap >= size:\n        raise ValueError("Invalid chunk parameters")\n    step = size - overlap\n    return [" ".join(words[i:i+size]) for i in range(0, len(words), step)]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'try:\n    chunk_text(["a", "b"], 2, 2)\n    assert False\nexcept ValueError:\n    assert chunk_text(["a", "b", "c", "d"], 2, 1) == ["a b", "b c", "c d", "d"]', description: 'Guard overlap >= size' }], explanation: 'Validate `0 <= overlap < size` before calling `range(..., step)`.' },
        { prompt: 'Fix `retrieve_top_k(query_vec, docs, k, min_score)` so chunks below `min_score` are filtered out.', starter_code: 'def retrieve_top_k(query_vec: list, docs: list, k: int, min_score: float = 0.0) -> list:\n    scored = [(sum(a*b for a,b in zip(query_vec, d["vec"])), d["text"]) for d in docs]\n    return [t for _, t in sorted(scored, reverse=True)[:k]]\n', solution_code: 'def retrieve_top_k(query_vec: list, docs: list, k: int, min_score: float = 0.0) -> list:\n    scored = []\n    for d in docs:\n        sim = sum(a * b for a, b in zip(query_vec, d["vec"]))\n        if sim >= min_score:\n            scored.append((sim, d["text"]))\n    return [t for _, t in sorted(scored, reverse=True)[:k]]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'docs = [{"vec": [1, 0], "text": "A"}, {"vec": [0, 1], "text": "B"}]; assert retrieve_top_k([1, 0], docs, 2, 0.5) == ["A"]', description: 'Filter low-similarity chunks' }], explanation: 'Filter by `sim >= min_score` so irrelevant chunks aren\'t injected into the prompt.' }
      ],
      writes: [
        { prompt: 'Write `InMemoryVectorStore` with `add(doc_id, text, vec)` and `search(query_vec, top_k)` returning top `top_k` dicts `{"id": ..., "text": ..., "score": ...}` sorted by cosine similarity.', starter_code: 'class InMemoryVectorStore:\n    pass\n', solution_code: 'class InMemoryVectorStore:\n    def __init__(self):\n        self._docs = []\n    def add(self, doc_id: str, text: str, vec: list):\n        self._docs.append({"id": doc_id, "text": text, "vec": vec})\n    def _cos(self, a: list, b: list) -> float:\n        na = sum(x*x for x in a) ** 0.5\n        nb = sum(x*x for x in b) ** 0.5\n        if na == 0 or nb == 0: return 0.0\n        return round(sum(x*y for x, y in zip(a, b)) / (na * nb), 4)\n    def search(self, query_vec: list, top_k: int = 3) -> list:\n        scored = [{"id": d["id"], "text": d["text"], "score": self._cos(query_vec, d["vec"])} for d in self._docs]\n        return sorted(scored, key=lambda x: x["score"], reverse=True)[:top_k]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'vs = InMemoryVectorStore(); vs.add("1", "Python", [1, 0]); vs.add("2", "Java", [0, 1]); res = vs.search([1, 0], 1); assert res[0]["id"] == "1" and res[0]["score"] == 1.0', description: 'In-memory RAG vector store' }], explanation: 'Compute cosine similarity against stored vectors and return top-K matches.' },
        { prompt: 'Write `build_grounded_prompt(query: str, chunks: list[dict]) -> str` formatting each chunk as `"[id] text"` followed by `"Question: <query>"`.', starter_code: 'def build_grounded_prompt(query: str, chunks: list) -> str:\n    pass\n', solution_code: 'def build_grounded_prompt(query: str, chunks: list) -> str:\n    ctx = "\\n".join(f"[{c[\'id\']}] {c[\'text\']}" for c in chunks)\n    return f"Use only the context below.\\n{ctx}\\nQuestion: {query}"\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'p = build_grounded_prompt("Who?", [{"id": "c1", "text": "Ada"}]); assert "[c1] Ada" in p and "Question: Who?" in p', description: 'Build grounded RAG prompt' }], explanation: 'Include chunk IDs so the LLM can cite sources.' },
        { prompt: 'Write `reciprocal_rank_fusion(list_a: list[str], list_b: list[str], k: int = 60) -> list[str]` combining two ranked doc ID lists using RRF score `sum(1 / (k + rank))`.', starter_code: 'def reciprocal_rank_fusion(list_a: list, list_b: list, k: int = 60) -> list:\n    pass\n', solution_code: 'def reciprocal_rank_fusion(list_a: list, list_b: list, k: int = 60) -> list:\n    scores = {}\n    for lst in (list_a, list_b):\n        for rank, doc_id in enumerate(lst, start=1):\n            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)\n    return [d for d, _ in sorted(scores.items(), key=lambda kv: (-kv[1], kv[0]))]\n', test_cases: [{ input: '', expectedOutput: '', assertionPython: 'assert reciprocal_rank_fusion(["d1", "d2"], ["d2", "d3"])[0] == "d2"', description: 'Hybrid search Reciprocal Rank Fusion' }], explanation: 'Accumulate `1 / (k + rank)` across both ranked lists and sort descending.' }
      ]
    }
  )
];

module.exports = { LESSONS_PART2 };
