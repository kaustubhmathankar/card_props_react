import Card from './components/card'
import './App.css'

function App() {

 const jobCards = [
  {
    id: 1,
    companyName: "Apple",
    logo: "https://th.bing.com/th/id/OIP.LAnc1A7sOtce-AFkXkyrEwHaHa?w=177&h=150&c=6&o=7&dpr=1.1&pid=1.7&rm=3",
    role: "Graphic Designer",
    tags: ["Full-time", "Remote"],
    price: "$100/hr",
    posted: "5 days ago"
  },
  {
    id: 2,
    companyName: "Google",
    logo: "https://th.bing.com/th?q=Google+Logo+White+Background&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.1&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247",
    role: "UI/UX Designer",
    tags: ["Full-time", "Onsite"],
    price: "$90/hr",
    posted: "2 days ago"
  },
  {
    id: 3,
    companyName: "Microsoft",
    logo: "https://th.bing.com/th/id/OIP._CscoIYqd6feFRTtJ006MwHaHa?w=143&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3",
    role: "Frontend Developer",
    tags: ["Part-time", "Remote"],
    price: "$80/hr",
    posted: "1 week ago"
  },
  {
    id: 4,
    companyName: "Amazon",
    logo: "https://th.bing.com/th/id/OIP.3LnIV1MEYIIESkTBW3rCgAHaFU?w=228&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3",
    role: "Web Designer",
    tags: ["Contract", "Remote"],
    price: "$75/hr",
    posted: "3 days ago"
  },
  {
    id: 5,
    companyName: "Netflix",
    logo: "https://th.bing.com/th?q=Netflix+Logo+App+Icon&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.1&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247",
    role: "Product Designer",
    tags: ["Full-time", "Remote"],
    price: "$110/hr",
    posted: "6 days ago"
  },
  {
    id: 6,
    companyName: "Meta",
    logo: "https://th.bing.com/th?q=Meta+Logo+Without+Background&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.1&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247",
    role: "UI Engineer",
    tags: ["Full-time", "Hybrid"],
    price: "$95/hr",
    posted: "4 days ago"
  },
  {
    id: 7,
    companyName: "Adobe",
    logo: "data:image/webp;base64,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",
    role: "Visual Designer",
    tags: ["Contract", "Remote"],
    price: "$85/hr",
    posted: "1 day ago"
  },
  {
    id: 8,
    companyName: "Spotify",
    logo: "https://th.bing.com/th/id/OIP.gG9rAmqAeVZ0g9Q5lAtagwHaHa?w=187&h=187&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3",
    role: "Brand Designer",
    tags: ["Part-time", "Remote"],
    price: "$70/hr",
    posted: "2 weeks ago"
  },
  {
    id: 9,
    companyName: "Tesla",
    logo: "data:image/webp;base64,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",
    role: "UI Designer",
    tags: ["Full-time", "Onsite"],
    price: "$120/hr",
    posted: "3 days ago"
  },
  {
    id: 10,
    companyName: "Airbnb",
    logo: "https://th.bing.com/th/id/OIP.kzGRe28QO-ZPj6WnTjCq2AHaEK?w=279&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3",
    role: "Interaction Designer",
    tags: ["Full-time", "Remote"],
    price: "$105/hr",
    posted: "5 days ago"
  }
];



  return(
    
      jobCards.map(function(elem,id){

       return <Card key = {elem.id} name ={elem.companyName }  logo = {elem.logo} roles = {elem.role} post = {elem.posted} prices = {elem.price} tag1 ={elem.tags[0]} tag2 ={elem.tags[1]}/>


    })
    
    
  )
}

export default App
