import { FoodList as rawFoodList, Menu_list as rawMenuList } from "../assets";

// Clean and normalize menu categories
export const categories = rawMenuList.map(item => {
  let name = item.MenuName;
  if (name === "Deserts") name = "Desserts";
  if (name === "Pure Veg") name = "Veg Delights";
  return {
    image: item.MenuImage,
    name: name
  };
});

// Clean and normalize food items
export const foodList = rawFoodList.map(item => {
  let category = item.catagory; // Raw key is 'catagory'
  if (category === "Dessert") category = "Desserts";
  if (category === "Deserts") category = "Desserts";
  
  let name = item.name;
  let description = item.description;
  
  // Clean up generic/duplicate names and add rich descriptions
  if (item._id === 21) {
    name = "Strawberry Panna Cotta";
    description = "A silky Italian cream dessert infused with vanilla bean and topped with fresh strawberry compote.";
  } else if (item._id === 22) {
    name = "Watermelon Mint Cooler";
    description = "Pressed watermelon, chilled and garnished with crushed mint leaves and lime juice.";
  } else if (item._id === 23) {
    name = "Green Detox Elixir";
    description = "A refreshing, vitamin-packed cold-press blend of baby spinach, celery, green apple, and ginger.";
  } else if (item._id === 16) {
    // Spaghetti category was listed as Sandwich in original code. We can re-categorize it to Pasta!
    category = "Pasta";
    name = "Spaghetti Marinara";
    description = "Freshly boiled spaghetti tossed in slow-simmered vine tomato marinara sauce and shaved parmesan.";
  }
  
  return {
    id: item._id,
    name: name,
    price: item.price,
    description: description || "Freshly cooked with premium, locally sourced ingredients and delivered hot.",
    image: item.image,
    category: category
  };
});
