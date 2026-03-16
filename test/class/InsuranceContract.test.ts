import {InsuranceContract} from "../../src/class/InsuranceContract";

describe("InsuranceContract", () => {
    let contract: InsuranceContract;

    beforeEach(() => {
        contract = new InsuranceContract("ID-4", "Client 4", false, "Health", 500, 7);
    })

    afterEach (() => {
        contract.deactivate();
        console.log ("InsuranceContract deactivated");
    })

    test( "All data is saved correctly", () => {
        expect(contract.contractId).toBe("ID-4");
        expect(contract.clientName).toBe("Client 4");
        expect(contract.isActive).toBeFalsy();
        expect(contract.insuranceType).toBe("Health");
        expect(contract.premium).toBe(500);
        expect(contract.termYears).toBe(7);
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
        expect(contract.calculateTotalPremium()).toBe(3500);
    })
})