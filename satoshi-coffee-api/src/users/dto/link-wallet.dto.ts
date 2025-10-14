import { IsEthereumAddress } from 'class-validator';

export class LinkWalletDto {
  @IsEthereumAddress()
  walletAddress: string;
}
