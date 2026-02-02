import { Bookmark } from "lucide-react";

function Card(props){
    

    return(
        <>
        
            <div className="parent">
            <div className="head">
                <img src={props.logo} alt="" />

                <div className="btn">
                    <button>Save <Bookmark size={15}/></button>
                </div>

            </div>


            <div className="mid">
                <div className="tag">
                    <h5 >{props.name}</h5> <br/>
                    <p>{props.post}</p>
                </div>
                <h5>{props.roles}</h5>
                
                <div className="det">
                    <div>{props.tag1}</div>
                    <div>{props.tag2}</div>
                </div>
            </div>


            <div className="bottom">
                <h5 className="price">{props.prices}</h5>
                <button className="apply">Apply now</button>
            </div>

    
        </div>
        
        </>



    )
}
export default Card;
