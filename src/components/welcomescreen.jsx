import { createContext } from "react"
import { useNavigate } from "react-router-dom"
const usercontext  = createContext();


function UserChoice(){
  const navigate = useNavigate();

  function handleChoice(category) {
    navigate("/questions", {
      state: { category: category }
    });
  }
 
  return (
    <>
       <main>
          <div className="userdisplay">
               <div className="choice" onClick={() => handleChoice("JavaScript")}>
                    <img id="choiceid" src="https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Unofficial_JavaScript_logo_2.svg/960px-Unofficial_JavaScript_logo_2.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20141107110902" alt="" />
               </div>
                 <div className="choice" onClick={() => handleChoice("React")}>
                    <img id="choiceid" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdW-h4yaBDUloinGi765NAsGRY06yhn_uFnjUfN9zilA&s=10" alt="" />
               </div>
                 <div className="choice" onClick={() => handleChoice("Python")}>
                    <img id="choiceid" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRxlzzwoXftetIxEVcchmapDhx5vVA32ko3Zk6x_2adA&s=10" alt="" />
               </div>  
               <div className="choice" onClick={() => handleChoice("Database & SQL")}>
                    <img id="choiceid" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2c39w9TJhtilJLheHWGyrTRsBnOi3HqCYYxmU10Mm5A&s=10" alt="" />
               </div>
               <div className="choice" onClick={() => handleChoice("Data Structures & Algorithms")  }>
                    <img id="choiceid" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiVAzS3_x14Lej0OD5Mxn5SuAr5n7bjeZip04eYOX1wA&s=10" alt="" />
               </div>
               <div className="choice" onClick={() => handleChoice("General Computer Science")}>
                    <img id="choiceid" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ99a5V4NjE2ZDIDpji7hmOf-2Wcu2C115x0jfGDCk-DQ&s=10" alt="" />
               </div>
          </div>
       </main>
    </>
  )
}
export default UserChoice ;
