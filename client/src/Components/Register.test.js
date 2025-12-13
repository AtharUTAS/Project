import { screen,render } from "@testing-library/react";
import Register from "./Register";

//Test suite which multiple test cases
describe("Testing Register",()=>{
    //test case1
    it("testing text box for username",()=>{
        render(<Register/>)
        const element = screen.getByLabelText("username")
        expect(element).toBeInTheDocument()
    })

    //test case2
    it("testing text box for user email",()=>{
        render(<Register/>)
        const element = screen.getByLabelText("useremail")
        expect(element).toBeInTheDocument()
    })

    //test case3
    it("testing text box for password",()=>{
        render(<Register/>)
        const element = screen.getByLabelText("password")
        expect(element).toBeInTheDocument()
    })

    //test case4
    it("testing text box for password",()=>{
        render(<Register/>)
        const element = screen.getByLabelText("register")
        expect(element).toBeInTheDocument()
    })
})
