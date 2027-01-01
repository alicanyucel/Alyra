import { AuthService } from "@alyra/auth";
import type { CanActivate, CanDeactivate } from "@alyra/router";

export class AuthGuard implements CanActivate {
  constructor(private readonly auth: AuthService) {}
  canActivate() { return this.auth.authenticated.get() && !this.auth.isExpired(); }
}

export class RoleGuard implements CanActivate {
  constructor(private readonly auth: AuthService, private readonly roles: string[]) {}
  canActivate() { return this.roles.some((role) => this.auth.hasRole(role)); }
}

export class PermissionGuard implements CanActivate {
  constructor(private readonly auth: AuthService, private readonly permissions: string[]) {}
  canActivate() { return this.permissions.every((permission) => this.auth.hasPermission(permission)); }
}

export class UnsavedChangesGuard implements CanDeactivate {
  constructor(private readonly isDirty: () => boolean) {}
  canDeactivate() {
    return !this.isDirty() || window.confirm("Kaydedilmemiş değişiklikler var. Ayrılmak istiyor musunuz?");
  }
}
