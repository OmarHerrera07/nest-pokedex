import { Module } from '@nestjs/common';
import { AxiosAdapater } from './adapter/axios.adapter';

@Module({
    providers: [AxiosAdapater],
    exports: [AxiosAdapater]
})
export class CommonModule {}
