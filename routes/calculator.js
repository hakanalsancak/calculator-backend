const express = require('express');
const router = express.Router();

// In-memory storage for calculation history
let history = [];

// POST /api/calculate - Perform calculation
router.post('/calculate', (req, res) => {
  try {
    const { num1, num2, operation } = req.body;

    // Validate input
    if (num1 === undefined || num2 === undefined || !operation) {
      return res.status(400).json({ error: 'Missing required fields: num1, num2, operation' });
    }

    const number1 = parseFloat(num1);
    const number2 = parseFloat(num2);

    if (isNaN(number1) || isNaN(number2)) {
      return res.status(400).json({ error: 'Invalid numbers provided' });
    }

    let result;
    let operationSymbol;

    // Perform calculation based on operation
    switch (operation) {
      case 'add':
        result = number1 + number2;
        operationSymbol = '+';
        break;
      case 'subtract':
        result = number1 - number2;
        operationSymbol = '-';
        break;
      case 'multiply':
        result = number1 * number2;
        operationSymbol = '×';
        break;
      case 'divide':
        if (number2 === 0) {
          return res.status(400).json({ error: 'Cannot divide by zero' });
        }
        result = number1 / number2;
        operationSymbol = '÷';
        break;
      default:
        return res.status(400).json({ error: 'Invalid operation. Use: add, subtract, multiply, divide' });
    }

    // Store in history
    const calculation = {
      num1: number1,
      num2: number2,
      operation: operationSymbol,
      result: result,
      timestamp: new Date().toISOString()
    };
    
    history.unshift(calculation); // Add to beginning of array
    
    // Keep only last 10 calculations
    if (history.length > 10) {
      history = history.slice(0, 10);
    }

    res.json({
      success: true,
      result: result,
      calculation: `${number1} ${operationSymbol} ${number2} = ${result}`
    });

  } catch (error) {
    console.error('Calculation error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/history - Get calculation history
router.get('/history', (req, res) => {
  res.json({
    success: true,
    history: history
  });
});

// DELETE /api/history - Clear calculation history
router.delete('/history', (req, res) => {
  history = [];
  res.json({
    success: true,
    message: 'History cleared'
  });
});

module.exports = router;
