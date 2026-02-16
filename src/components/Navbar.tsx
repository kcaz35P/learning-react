export default function Navbar(){
    let items:number[] = [12,13,14,15];
    //items = []
    return (
        <div className="font-bold">
            {items.length === 0 && <p>No Value</p>}
            <ul>
                {items.map((item)=>
                    <li onClick={()=>alert(`You Clicked Number ${item}`)}><a href="#">
                        {item}
                    </a></li>
                )}
            </ul>
        </div>
    )
}