/*
Copyright (c) 2014, Lee Wenzhu

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/

const _ = require('underscore')

exports.ngrams = function (sequence, n, startSymbol, endSymbol) {
  return ngrams(sequence, n, startSymbol, endSymbol)
}

exports.bigrams = function (sequence, startSymbol, endSymbol) {
  return ngrams(sequence, 2, startSymbol, endSymbol)
}

exports.trigrams = function (sequence, startSymbol, endSymbol) {
  return ngrams(sequence, 3, startSymbol, endSymbol)
}

const ngrams = function (sequence, n, startSymbol, endSymbol) {
  const result = []

  if (!_.isArray(sequence)) {
    sequence = sequence.split('')
  }

  // Pad the sequence with (n - 1) start and/or end symbols, then take a
  // sliding window over it. Padding first keeps every result n long, even
  // when the sequence itself is shorter than n.
  let padded = []
  if (typeof startSymbol !== 'undefined' && startSymbol !== null) {
    for (let i = 0; i < n - 1; i++) {
      padded.push(startSymbol)
    }
  }
  padded = padded.concat(sequence)
  if (typeof endSymbol !== 'undefined' && endSymbol !== null) {
    for (let i = 0; i < n - 1; i++) {
      padded.push(endSymbol)
    }
  }

  for (let i = 0; i + n <= padded.length; i++) {
    result.push(padded.slice(i, i + n))
  }

  return result
}
