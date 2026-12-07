export function isTodo(value?: string): boolean {
  if (!value) return true;
  return value.trim().toUpperCase().startsWith("TODO:");
}

export function isPrivateFastGuardRepo(url?: string): boolean {
  if (!url) return false;
  return url.includes("piyushstevesai/FastGuard_Managemnet_App");
}

