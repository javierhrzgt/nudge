export function isInvitationActive(
  invitation: {
    status: string;
    expires_at: string;
  },
  now: Date,
): boolean {
  return (
    invitation.status === "pending" &&
    new Date(invitation.expires_at).getTime() > now.getTime()
  );
}
