export class UserEntity {
    constructor(
        public googleId: string,
        public displayName: string,
        public email: string,
        public photo?: string,
    ) { }

    static fromGoogle(profile: any) {
        return new UserEntity(
            profile.id,
            profile.displayName,
            profile.emails?.[0]?.value,
            profile.photos?.[0]?.value,
        );
    }
}
