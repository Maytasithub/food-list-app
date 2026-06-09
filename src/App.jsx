import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import './App.css'

function App() {
  const [foods, setFoods] = useState([])
  const [foodName, setFoodName] = useState('')

  const loadFoods = async () => {
    const { data, error } = await supabase
      .from('foods')
      .select('*')
      .order('id', { ascending: false })

    if (!error) {
      setFoods(data)
    }
  }

  const addFood = async () => {
    if (!foodName.trim()) return

    await supabase
      .from('foods')
      .insert([{ name: foodName }])

    setFoodName('')
    loadFoods()
  }

  const deleteFood = async (id) => {
    await supabase
      .from('foods')
      .delete()
      .eq('id', id)

    loadFoods()
  }

  useEffect(() => {
    loadFoods()
  }, [])

  return (
    <div className="container">
      <h1>🍜 รายการอาหาร</h1>

      <div className="input-row">
        <input
          value={foodName}
          onChange={(e) => setFoodName(e.target.value)}
          placeholder="เพิ่มรายการอาหาร"
        />

        <button onClick={addFood}>
          เพิ่ม
        </button>
      </div>

      {foods.map((food) => (
        <div
          key={food.id}
          className="food-item"
        >
          <span>{food.name}</span>

          <button
            className="delete-btn"
            onClick={() =>
              deleteFood(food.id)
            }
          >
            ลบ
          </button>
        </div>
      ))}
    </div>
  )
}

export default App