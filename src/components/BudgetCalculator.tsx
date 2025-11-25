// app/components/BudgetCalculator.tsx

import { useState } from 'react'
import {
  calculateBudget,
  type ActivityItem,
  type BudgetResponse,
} from '@/api/api'

export function BudgetCalculator() {
  const [activities, setActivities] = useState<ActivityItem[]>([])
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('food')
  const [budget, setBudget] = useState<BudgetResponse | null>(null)
  const [loading, setLoading] = useState(false)

  const categories = [
    'food',
    'transport',
    'attraction',
    'entertainment',
    'other',
  ]

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !price) return

    const newActivity: ActivityItem = {
      name: name.trim(),
      price: parseFloat(price),
      category,
    }

    setActivities([...activities, newActivity])
    setName('')
    setPrice('')
  }

  const handleCalculate = async () => {
    if (activities.length === 0) return

    setLoading(true)
    try {
      const result = await calculateBudget(activities)
      setBudget(result)
    } catch (err) {
      console.error('Budget calculation error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleRemove = (index: number) => {
    setActivities(activities.filter((_, i) => i !== index))
    setBudget(null)
  }

  return (
    <div className="budget-calculator">
      <h3>Budget Calculator</h3>

      <form onSubmit={handleAddActivity} className="add-activity-form">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Activity name"
          className="input"
        />
        <input
          type="number"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price"
          className="input"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="select"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <button type="submit" className="button">
          Add
        </button>
      </form>

      {activities.length > 0 && (
        <>
          <div className="activities-list">
            <h4>Activities ({activities.length})</h4>
            {activities.map((activity, index) => (
              <div key={index} className="activity-item">
                <div>
                  <strong>{activity.name}</strong> - $
                  {activity.price.toFixed(2)}
                  <span className="category-badge">{activity.category}</span>
                </div>
                <button
                  onClick={() => handleRemove(index)}
                  className="remove-button"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={handleCalculate}
            disabled={loading}
            className="calculate-button"
          >
            {loading ? 'Calculating...' : 'Calculate Budget'}
          </button>
        </>
      )}

      {budget && (
        <div className="budget-results">
          <h4>Budget Summary</h4>
          <div className="total">
            <strong>Total:</strong> ${budget.total.toFixed(2)}
          </div>
          <div className="by-category">
            <h5>By Category:</h5>
            {Object.entries(budget.by_category).map(([cat, amount]) => (
              <div key={cat} className="category-total">
                <span>{cat}:</span>
                <span>${amount.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
