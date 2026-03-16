import {LoanContract} from "../../src/class/LoanContract";

describe("LoanContract", () => {
    let contract: LoanContract;

    beforeEach(() => {
        contract = new LoanContract("ID-3", "Client 3", false, 10000, 500, 24)
    })

    afterEach (() => {
        contract.deactivate();
        console.log ("LoanContract deactivated");
    })

    test( "All data is saved correctly", () => {
        expect(contract.contractId).toBe("ID-3");
        expect(contract.clientName).toBe("Client 3");
        expect(contract.isActive).toBeFalsy();
        expect(contract.loanAmount).toBe(10000);
        expect(contract.monthlyPayment).toBe(500);
        expect(contract.loanTermMonths).toBe(24);
    })

    test( "Activate contract", () => {
        contract.activate();
        expect(contract.isActive).toBeTruthy();
    })

    test( "Deactivate contract", () => {
        contract.activate();
        contract.deactivate();
        expect(contract.isActive).toBeFalsy();
    })

    test("Total payment amount", () => {
        expect(contract.calculateTotalPayment()).toBe(12000);
    })
})