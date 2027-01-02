export function invitationLink(origin: string, id: string): string {
  const clean = origin.replace(/\/$/, "");
  return `${clean}/invite/${id}`;
}
