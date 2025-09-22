"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useParams } from "next/navigation"

const productData = {
  snacks: [
    { id: 1, name: "Potato Chips Classic", price: 50, image: "/potato-chips-bag.png" },
    { id: 2, name: "Chocolate Cookies", price: 360, image: "/chocolate-cookies.png" },
    { id: 3, name: "Mixed Nuts", price: 560, image: "/mixed-nuts-bowl.jpg" },
    { id: 4, name: "Granola Bars", price: 480, image: "/granola-energy-bars.jpg" },
    { id: 5, name: "Pretzels", price: 280, image: "/twisted-pretzels.jpg" },
    { id: 6, name: "Trail Mix", price: 640, image: "/trail-mix-nuts-dried-fruit.jpg" },
    { id: 7, name: "Popcorn", price: 220, image: "/popcorn.png" },
    { id: 8, name: "Crackers", price: 320, image: "/crackers.png" },
    { id: 9, name: "Cheese Puffs", price: 260, image: "/cheese puffs.png" },
    { id: 10, name: "Beef Jerky", price: 720, image: "/beef jurky.png" },
    { id: 11, name: "Rice Cakes", price: 340, image: "/placeholder-vg345.png" },
    { id: 12, name: "Fruit Gummies", price: 300, image: "/colorful-gummy-bears.jpg" },
    { id: 13, name: "Chocolate Bar", price: 200, image: "/placeholder-0nsg4.png" },
    { id: 14, name: "Peanut Butter Cups", price: 400, image: "/peanut-butter-cups.jpg" },
    { id: 15, name: "Tortilla Chips", price: 320, image: "/placeholder-lcqqs.png" },
    { id: 16, name: "Energy Bars", price: 520, image: "/placeholder-5u3mp.png" },
    { id: 17, name: "Dried Fruit", price: 460, image: "/placeholder-z41di.png" },
    { id: 18, name: "Protein Bars", price: 600, image: "/protein-bars-fitness.jpg" },
    { id: 19, name: "Veggie Chips", price: 380, image: "/placeholder-wylnf.png" },
    { id: 20, name: "Candy Mix", price: 320, image: "/placeholder.svg?height=200&width=200" },
  ],
  vegetables: [
    { id: 21, name: "Fresh Carrots", price: 160, image: "/carrots.png" },
    { id: 22, name: "Broccoli", price: 200, image: "/broccoli.png" },
    { id: 23, name: "Bell Peppers", price: 320, image: "/bell peppers.png" },
    { id: 24, name: "Spinach", price: 220, image: "/spinach.png" },
    { id: 25, name: "Tomatoes", price: 280, image: "/tomato.png" },
    { id: 26, name: "Onions", price: 140, image: "/onion.png" },
    { id: 27, name: "Potatoes", price: 240, image: "/potato.png" },
    { id: 28, name: "Cucumber", price: 120, image: "/cucumber.png" },
    { id: 29, name: "Lettuce", price: 180, image: "/lettuce.png" },
    { id: 30, name: "Celery", price: 160, image: "/celery.png" },
    { id: 31, name: "Zucchini", price: 220, image: "/placeholder.svg?height=200&width=200" },
    { id: 32, name: "Cauliflower", price: 260, image: "/placeholder.svg?height=200&width=200" },
    { id: 33, name: "Green Beans", price: 240, image: "/placeholder.svg?height=200&width=200" },
    { id: 34, name: "Asparagus", price: 360, image: "/placeholder.svg?height=200&width=200" },
    { id: 35, name: "Sweet Corn", price: 300, image: "/placeholder.svg?height=200&width=200" },
    { id: 36, name: "Mushrooms", price: 320, image: "/placeholder.svg?height=200&width=200" },
    { id: 37, name: "Radishes", price: 140, image: "/placeholder.svg?height=200&width=200" },
    { id: 38, name: "Kale", price: 240, image: "/placeholder.svg?height=200&width=200" },
    { id: 39, name: "Brussels Sprouts", price: 280, image: "/placeholder.svg?height=200&width=200" },
    { id: 40, name: "Eggplant", price: 220, image: "/placeholder.svg?height=200&width=200" },
  ],
  fruits: [
    { id: 41, name: "Red Apples", price: 320, image: "/apples.png" },
    { id: 42, name: "Bananas", price: 200, image: "/banana.png" },
    { id: 43, name: "Oranges", price: 340, image: "/orange.png" },
    { id: 44, name: "Strawberries", price: 480, image: "/strawberry.png" },
    { id: 45, name: "Grapes", price: 380, image: "/grapes.png" },
    { id: 46, name: "Blueberries", price: 560, image: "/blueberry.png" },
    { id: 47, name: "Pineapple", price: 320, image: "/pineapple.png" },
    { id: 48, name: "Mango", price: 240, image: "/mango.png" },
    { id: 49, name: "Avocado", price: 160, image: "/avocado.png" },
    { id: 50, name: "Lemons", price: 220, image: "/lemon.png" },
    { id: 51, name: "Limes", price: 200, image: "/placeholder.svg?height=200&width=200" },
    { id: 52, name: "Peaches", price: 360, image: "/placeholder.svg?height=200&width=200" },
    { id: 53, name: "Pears", price: 300, image: "/placeholder.svg?height=200&width=200" },
    { id: 54, name: "Cherries", price: 640, image: "/placeholder.svg?height=200&width=200" },
    { id: 55, name: "Watermelon", price: 480, image: "/placeholder.svg?height=200&width=200" },
    { id: 56, name: "Cantaloupe", price: 320, image: "/placeholder.svg?height=200&width=200" },
    { id: 57, name: "Kiwi", price: 400, image: "/placeholder.svg?height=200&width=200" },
    { id: 58, name: "Raspberries", price: 520, image: "/placeholder.svg?height=200&width=200" },
    { id: 59, name: "Blackberries", price: 540, image: "/placeholder.svg?height=200&width=200" },
    { id: 60, name: "Plums", price: 340, image: "/placeholder.svg?height=200&width=200" },
  ],
  beverages: [
    { id: 61, name: "Orange Juice", price: 200, image: "/orange juice.png" },
    { id: 62, name: "Apple Juice", price: 360, image: "/apple juice.png" },
    { id: 63, name: "Sparkling Water", price: 240, image: "/spark water.png" },
    { id: 64, name: "Cola", price: 280, image: "/cola.png" },
    { id: 65, name: "Lemon Soda", price: 220, image: "/lemon soda.png" },
    { id: 66, name: "Energy Drink", price: 320, image: "/energy drink.png" },
    { id: 67, name: "Iced Tea", price: 260, image: "/iced tea.png" },
    { id: 68, name: "Coffee", price: 480, image: "/coffee.png" },
    { id: 69, name: "Green Tea", price: 380, image: "/green tea.png" },
    { id: 70, name: "Sports Drink", price: 240, image: "/sports drink .png" },
    { id: 71, name: "Coconut Water", price: 300, image: "/placeholder.svg?height=200&width=200" },
    { id: 72, name: "Cranberry Juice", price: 400, image: "/placeholder.svg?height=200&width=200" },
    { id: 73, name: "Grape Juice", price: 340, image: "/placeholder.svg?height=200&width=200" },
    { id: 74, name: "Lemonade", price: 280, image: "/placeholder.svg?height=200&width=200" },
    { id: 75, name: "Mineral Water", price: 160, image: "/placeholder.svg?height=200&width=200" },
    { id: 76, name: "Smoothie", price: 440, image: "/placeholder.svg?height=200&width=200" },
    { id: 77, name: "Protein Shake", price: 560, image: "/placeholder.svg?height=200&width=200" },
    { id: 78, name: "Kombucha", price: 400, image: "/placeholder.svg?height=200&width=200" },
    { id: 79, name: "Almond Milk", price: 320, image: "/placeholder.svg?height=200&width=200" },
    { id: 80, name: "Soy Milk", price: 300, image: "/placeholder.svg?height=200&width=200" },
  ],
  "dairy-products": [
    { id: 81, name: "Whole Milk", price: 280, image: "/whole milk.png" },
    { id: 82, name: "2% Milk", price: 260, image: "/2 milk.png" },
    { id: 83, name: "Skim Milk", price: 250, image: "/skim milk.png" },
    { id: 84, name: "Greek Yogurt", price: 480, image: "/greek yogurt.png" },
    { id: 85, name: "Cheddar Cheese", price: 400, image: "/chedder cheese.png" },
    { id: 86, name: "Mozzarella Cheese", price: 380, image: "/m cheese.png" },
    { id: 87, name: "Butter", price: 360, image: "/butter.png" },
    { id: 88, name: "Cream Cheese", price: 320, image: "/c cheese.png" },
    { id: 89, name: "Sour Cream", price: 240, image: "/s cream.png" },
    { id: 90, name: "Heavy Cream", price: 300, image: "/h cream.png" },
    { id: 91, name: "Cottage Cheese", price: 280, image: "/placeholder.svg?height=200&width=200" },
    { id: 92, name: "Swiss Cheese", price: 480, image: "/placeholder.svg?height=200&width=200" },
    { id: 93, name: "Parmesan Cheese", price: 640, image: "/placeholder.svg?height=200&width=200" },
    { id: 94, name: "Vanilla Yogurt", price: 340, image: "/placeholder.svg?height=200&width=200" },
    { id: 95, name: "Strawberry Yogurt", price: 340, image: "/placeholder.svg?height=200&width=200" },
    { id: 96, name: "Ice Cream", price: 560, image: "/placeholder.svg?height=200&width=200" },
    { id: 97, name: "Frozen Yogurt", price: 440, image: "/placeholder.svg?height=200&width=200" },
    { id: 98, name: "Whipped Cream", price: 260, image: "/placeholder.svg?height=200&width=200" },
    { id: 99, name: "Buttermilk", price: 220, image: "/placeholder.svg?height=200&width=200" },
    { id: 100, name: "Goat Cheese", price: 520, image: "/placeholder.svg?height=200&width=200" },
  ],
  "household-items": [
    { id: 101, name: "Dish Soap", price: 320, image: "/dish soap.png" },
    { id: 102, name: "Laundry Detergent", price: 720, image: "/laundry d.png" },
    { id: 103, name: "Paper Towels", price: 520, image: "/paper towels.png" },
    { id: 104, name: "Toilet Paper", price: 1040, image: "/toilet paper.png" },
    { id: 105, name: "All-Purpose Cleaner", price: 380, image: "/all p clean.png" },
    { id: 106, name: "Sponges", price: 240, image: "/sponge.png" },
    { id: 107, name: "Trash Bags", price: 640, image: "/trash bags.png" },
    { id: 108, name: "Aluminum Foil", price: 360, image: "/a foil.png" },
    { id: 109, name: "Plastic Wrap", price: 300, image: "/plastic wrap.png" },
    { id: 110, name: "Fabric Softener", price: 480, image: "/fabric s.png" },
    { id: 111, name: "Glass Cleaner", price: 280, image: "/placeholder.svg?height=200&width=200" },
    { id: 112, name: "Bleach", price: 240, image: "/placeholder.svg?height=200&width=200" },
    { id: 113, name: "Air Freshener", price: 340, image: "/placeholder.svg?height=200&width=200" },
    { id: 114, name: "Disinfectant Wipes", price: 440, image: "/placeholder.svg?height=200&width=200" },
    { id: 115, name: "Vacuum Bags", price: 560, image: "/placeholder.svg?height=200&width=200" },
    { id: 116, name: "Light Bulbs", price: 720, image: "/placeholder.svg?height=200&width=200" },
    { id: 117, name: "Batteries", price: 600, image: "/placeholder.svg?height=200&width=200" },
    { id: 118, name: "Rubber Gloves", price: 320, image: "/placeholder.svg?height=200&width=200" },
  ],
}
export default function ProductsPage() {
  const params = useParams()
  const category = params.category as string
  const [searchQuery, setSearchQuery] = useState("")
  const [cartCount, setCartCount] = useState(0)
  const [filteredProducts, setFilteredProducts] = useState<any[]>([])

  const products = productData[category as keyof typeof productData] || []
  const categoryName = category?.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase()) || "Products"

  useEffect(() => {
    if (searchQuery) {
      const filtered = products.filter((product) => product.name.toLowerCase().includes(searchQuery.toLowerCase()))
      setFilteredProducts(filtered)
    } else {
      setFilteredProducts(products)
    }
  }, [searchQuery, products])

  const addToCart = (product: any) => {
    // Get existing cart from localStorage
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]")

    // Check if product already exists in cart
    const existingItem = existingCart.find((item: any) => item.id === product.id)

    if (existingItem) {
      existingItem.quantity += 1
    } else {
      existingCart.push({ ...product, quantity: 1 })
    }

    // Save back to localStorage
    localStorage.setItem("cart", JSON.stringify(existingCart))
    setCartCount(existingCart.reduce((total: number, item: any) => total + item.quantity, 0))
  }

  useEffect(() => {
    // Load cart count on component mount
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]")
    setCartCount(existingCart.reduce((total: number, item: any) => total + item.quantity, 0))
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm" className="mr-4">
                  ← Back
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-primary">GroceryStore</h1>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-lg mx-8">
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground text-sm">
                  🔍
                </span>
                <Input
  type="text"
  placeholder={"Search in " + categoryName + "..."}
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  className="pl-10 pr-4"
/>

              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Link href="/cart">
                <Button variant="outline" size="sm" className="relative bg-transparent">
                  🛒 Cart
                  {cartCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                      {cartCount}
                    </Badge>
                  )}
                </Button>
              </Link>
              <Button variant="outline" size="sm">
                👤 Profile
              </Button>
              <Button variant="outline" size="sm" onClick={() => (window.location.href = "/")}>
                🚪 Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">{categoryName}</h2>
          <p className="text-muted-foreground">
            {filteredProducts.length} products available
            {searchQuery && ` matching "${searchQuery}"`}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="aspect-square rounded-lg overflow-hidden mb-4 bg-muted">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold text-sm mb-2 line-clamp-2">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">₹{product.price}</span>
                  <Button size="sm" onClick={() => addToCart(product)} className="text-xs px-3">
                    + Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && searchQuery && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No products found matching "{searchQuery}"</p>
            <Button variant="outline" className="mt-4 bg-transparent" onClick={() => setSearchQuery("")}>
              Clear Search
            </Button>
          </div>
        )}
      </main>
    </div>
  )
}