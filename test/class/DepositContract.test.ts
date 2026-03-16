import {DepositContract} from "../../src/class/DepositContract";

describe("DepositContract", () => {
    let contract: DepositContract;

    beforeEach(() => {
        contract = new DepositContract("ID-2", "Client 2", false, 1500, 2.5)
    })

    afterEach (() => {
        contract.deactivate();
        console.log ("DepositContract deactivated");
    })

    test( "All data is saved correctly", () => {
        expect(contract.contractId).toBe("ID-2");
        expect(contract.clientName).toBe("Client 2");
        expect(contract.isActive).toBeFalsy();
        expect(contract.amount).toBe(1500);
        expect(contract.interestRate).toBe(2.5);
    })

    test( "Activate contract", () => {
        contract.activate();
        expect(contract.isActive).toBeTruthy();
    })

    test( "Deactivate contract", () => {
        contract.activate();
        contract.deactivate();
        expect(contract.isActive).toBeFalsy()
    })

    test("Interest calculation", () => {
        expect(contract.calculateInterest()).toBe(37.5)
    })
})