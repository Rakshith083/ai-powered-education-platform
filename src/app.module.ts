import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CollegesModule } from './modules/colleges/colleges.module';
import { CoursesModule } from './modules/courses/courses.module';
import { CourseTagsModule } from './modules/course-tags/course-tags.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import * as path from 'path';
import * as fs from 'fs';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { CourseTagMapModule } from './modules/course-tag-map/course-tag-map.module';
import { CourseCollegeMapModule } from './modules/course-college-map/course-college-map.module';
import { AiModule } from './modules/ai/ai.module';

@Module({
  imports: [
    CollegesModule,
    CoursesModule,
    CourseTagsModule,
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule, ConfigModule.forRoot({
        envFilePath: '.env',
        isGlobal: true,
      })],
      inject: [ConfigService],
      useFactory: (configService: ConfigService): TypeOrmModuleOptions => {
        const isSslEnabled = configService.get('IS_SSL_DB') === 'true';
        const rejectUnauthorized = configService.get('REJECT_UNAUTHORIZED') === 'true';

        return {
          type: (configService.get<string>('DB_TYPE') ?? 'postgres') as 'postgres',
          autoLoadEntities: configService.get<boolean>('AUTO_LOAD_ENTITIES') ?? true,
          synchronize: configService.get<boolean>('DB_SYNC') ?? true,
          poolSize: configService.get<number>('POOL_SIZE') ?? 20,
          port: configService.get<number>('DB_PORT'),
          username: configService.get<string>('DB_USERNAME'),
          password: configService.get<string>('DB_PASSWORD'),
          host: configService.get<string>('DB_HOST'),
          database: configService.get<string>('DB_NAME'),
          logging: false,
          ssl: isSslEnabled
            ? (() => {
              try {
                const caPath = path.join(__dirname, '..', '..', '..', 'certificates', 'db-ca.pem');
                if (fs.existsSync(caPath)) {
                  return { ca: fs.readFileSync(caPath, 'utf8') };
                }
              } catch (e) {
                console.error(e)
                // ignore and fall back
              }
              return { rejectUnauthorized } as any;
            })()
            : false,
        };
      },
    }),
    CourseTagMapModule,
    CourseCollegeMapModule,
    AiModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }