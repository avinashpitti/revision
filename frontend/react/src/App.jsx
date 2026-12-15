import Counter from "./Counter"
import Employee from "./Employee"
function App(){
  return(
    <>
      <Employee name="Rahul" role="Python Developer" salary={30000}/>
      <Employee name="Priya" role="React Developer" salary={35000}/>
      <Employee name="Arjun" role="Backend Developer" salary={40000}/>
      <Counter/> 
    </>
  )
}

export default App