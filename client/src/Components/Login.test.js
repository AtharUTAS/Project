import { screen,render } from "@testing-library/react";
import Login from "./Login";

describe("Testing Login",()=>{
    it("testing text box for user email",()=>{
        render(<Login/>)
        const element = screen.getByLabelText("useremail")
        expect(element).toBeInTheDocument()
    })

    it("testing text box for password",()=>{
        render(<Login/>)
        const element = screen.getByLabelText("password")
        expect(element).toBeInTheDocument()
    })

    it("test button",()=>{
        render(<Login/>)
        const e1=screen.getByTestId("e1")
        expect(e1).toBeInTheDocument()
    })
})
