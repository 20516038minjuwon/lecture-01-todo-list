import {useState} from "react";

function App() {
    const [todo , setTodo] = useState("");
    const[toDos,setToDos] = useState([]);

    const onChange = event => setTodo(event.target.value);
    const onSubmit=event => {
        event.preventDefault(); //기본으로 적용되어져 있는  onSubmit기능을 사용하지 않겠다
        if (todo===""){
            return;    //입력되어진 todo의 값이 빈 string이라면 함수종료
        }

        setToDos([...toDos,todo]);
        //위의 3줄의 코드에 의미 : 사용자가 아무것도 안집어넣은 상태라면(빈스트리밍;빈칸)리턴을 하고 끝낸다.
        // 그것이 아니라면 setDos를 실행한다.
        setTodo("");
    };
    return <div>
        <h1>My ToDo</h1>
        {/*onSubmit : form에 묶여져 있는 input들의 값들을 어딘가로 전송할 때 사용하는 속성*/}
        <form onSubmit={onSubmit}>
            <input
                //onchange:변경사항이 있을때 동작하는 속성 그안에 함수를 집어넣어서 실행
                //event:변화가 일어난 동작 자체를 event객체로서 표현
                //event.target.value =>동작의 타겟의, 값이 무엇이냐
                onChange={onChange}
                //HTML 에서는 input에다가 미리값을 집어넣어줄 때 사용
                //리엑트에서 state를 넣어서 사용하게되면 화면에 출력되는 갓을 변경해줌
                value={todo}
                placeholder={"write your to do ..."} />
            <button>Add to do</button>

            {/*//버튼을 누르면 input에 입력되어져잇는 값을 저장*/}
        </form>
        <hr />
        <ul>
            {/*map 메소드는 forEach와 동일하게 동작*/}
            {/*map을 사용하게 되면 꼭! key를 넣어줘야함. 리엑트가 관리하기 위함*/}
            {/*key속성은 생성되는 HTML중 유일한 값을 가져야함*/}
            {toDos.map((item,index)=>(<li key={index}>{item}</li> ))}
        </ul>
    </div>
}

export default App
