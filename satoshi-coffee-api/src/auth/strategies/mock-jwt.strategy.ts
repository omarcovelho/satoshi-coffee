import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from 'passport-custom';
import { AuthService } from "../auth.service";
import { UsersService } from "src/users/users.service";

@Injectable()
export class MockStrategy extends PassportStrategy(Strategy, 'jwt') {

  constructor(private usersService: UsersService) {
    super();
  }
  
  async validate(req: Request) {
    // This simulates what JwtStrategy.validate() would normally return
    let user = await this.usersService.findByUsername("admin@example.com");
    return {
      userId: user?.id,
      email: user?.email
    };
  }
}