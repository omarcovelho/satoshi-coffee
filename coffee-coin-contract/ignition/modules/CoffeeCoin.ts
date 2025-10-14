import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

/**
 * Ignition module que define o deploy do contrato CoffeeCoin.
 * Simples, mas pode evoluir para aceitar parâmetros (supply, owner, etc.)
 */
const CoffeeCoinModule = buildModule("CoffeeCoinModule", (m) => {
  const deployer = m.getAccount(0);
  const coffeeCoin = m.contract("CoffeeCoin", [deployer]);
  return { coffeeCoin };
});

export default CoffeeCoinModule;