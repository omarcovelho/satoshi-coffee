import { Injectable, Logger } from '@nestjs/common';
import { ethers } from 'ethers';
import  CoffeeCoin from '../abi/CoffeeCoin.json';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class BlockChainService {

  private readonly logger = new Logger(BlockChainService.name)
  private provider: ethers.JsonRpcProvider
  private contract: ethers.Contract
  private wallet: ethers.Wallet

  constructor(private readonly configService: ConfigService) {
    const rpcUrl = this.configService.getOrThrow<string>('RPC_URL')
    const privateKey = this.configService.getOrThrow<string>('OWNER_PRIVATE_KEY')
    const contractAddress = this.configService.getOrThrow<string>('COFFEECOIN_ADDRESS')

    this.logger.log(`Connecting to CoffeeCoin at ${contractAddress}`)

    this.provider = new ethers.JsonRpcProvider(rpcUrl);
    this.wallet = new ethers.Wallet(privateKey, this.provider);

    this.contract = new ethers.Contract(
      process.env.COFFEECOIN_ADDRESS!,
      CoffeeCoin.abi,
      this.wallet
    )
  }

  async mintTokens(to: string, amount: number): Promise<string> {
    this.logger.log(`Minting ${amount} COFFEE tokens to ${to}...`)
    const tx = await this.contract.mint(to, ethers.parseUnits(amount.toString(), 18))
    const receipt = await tx.wait()
    this.logger.log(`✅ Minted successfully, txHash: ${receipt.hash}`)
    return receipt.hash
  }

  async balanceOf(address: string): Promise<string> {
    const balance = await this.contract.balanceOf(address)
    return ethers.formatUnits(balance, 18)
  }
}
