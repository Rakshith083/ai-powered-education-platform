// src/logger/custom-logger.service.ts
import { LoggerService } from '@nestjs/common';
import * as os from 'os';

import chalk from 'chalk';

const logger = console.log;

export class CustomLogger implements LoggerService {
    constructor(
        private readonly context: string,
    ) { }
    private formatMessage(level: string, message: string, context?: string) {
        const timestamp = new Date().toISOString();
        const hostname = os.hostname();
        const ctx = this.context ? `[${this.context}]` : '';
        return `${timestamp} | ${hostname} | ${level.toUpperCase()} ${ctx} : ${message}`;
    }

    log(message: string, context?: string) {
        logger(chalk.blueBright(this.formatMessage('info', message, context)));
    }

    error(message: any, trace?: string, context?: string) {
        const error = message instanceof Error ? message : undefined;
        const errorMessage = error ? error.toString() : message;
        const errorTrace = trace ?? error?.stack;

        logger(chalk.redBright(this.formatMessage('error', errorMessage, context)));
        if (errorTrace) logger(chalk.red(errorTrace));
    }

    warn(message: string, context?: string) {
        logger(chalk.yellow(this.formatMessage('warn', message, context)));
    }

    debug(message: string, context?: string) {
        logger(chalk.magenta(this.formatMessage('debug', message, context)));
    }

    verbose(message: string, context?: string) {
        logger(chalk.cyan(this.formatMessage('verbose', message, context)));
    }
}
