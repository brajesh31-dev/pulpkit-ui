# Privacy

PulpKit UI is client-side. The component runtime and gallery do not require an account or send entered values or interaction events to a PulpKit server. Form values become available to the embedding page and can be submitted by that page. The gallery writes to the clipboard only when you request a copy action; sound can be switched off in the gallery.

The hosted demo requests page assets from its host. GitHub, package registries, CDNs, and linked sites have their own policies and may log requests. An application adopting the components controls its forms, analytics, storage, and any third-party scripts; its own disclosure should describe those behaviors. Avoid including personal data, logs containing credentials, or private form values in public issue reports. See [Support](SUPPORT.md) and [Security](SECURITY.md).
