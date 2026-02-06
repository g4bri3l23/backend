import { Module } from '@nestjs/common';
import { TaskModule } from './tasks/tasks.module';
import { ProjectsModule } from './projects/projects.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { HelloController } from './hello/hello.controller';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5433,
      username: 'cidwa',
      password: 'c1dw4d3b14n',
      database: 'cidwaprueba',
      entities: ['dist/**/*.entity{.ts,.js'],
      synchronize: false,
      retryDelay: 3000,
      retryAttempts: 10,
    }),
    TaskModule,
    ProjectsModule,
    AuthModule,
    UsersModule,
    UserModule,
  ],
  controllers: [HelloController],
})
export class AppModule {}
