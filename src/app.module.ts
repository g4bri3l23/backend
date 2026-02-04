import { Module } from '@nestjs/common';
import { TaskModule } from './tasks/tasks.module';
import { ProjectsModule } from './projects/projects.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { HelloController } from './hello/hello.controller';
import { UserModule } from './user/user.module';

@Module({
  imports: [TaskModule, ProjectsModule, AuthModule, UsersModule, UserModule],
  controllers: [HelloController],
})
export class AppModule {}
