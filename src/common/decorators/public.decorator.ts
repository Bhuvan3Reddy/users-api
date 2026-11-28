import { SetMetadata } from '@nestjs/common';

// Mark a route/controller with @Public() to skip the API key guard
export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
