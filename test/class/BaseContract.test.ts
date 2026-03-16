
import {BaseContract} from "../../src/class/BaseContract";

describe("BaseContract", () => {
    let contract: BaseContract;

    beforeEach(() => {
        contract = new BaseContract ("ID-1","Client 1", false)
        })

    afterEach (() => {
        contract.deactivate();
        console.log ("BaseContract deactivated");
    })

    test( "All data is saved correctly", () => {
        expect(contract.contractId).toBe("ID-1");
        expect(contract.clientName).toBe("Client 1");
        expect(contract.isActive).toBeFalsy();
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
})