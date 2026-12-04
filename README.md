Seaserver

Downloads for Seaserver and its apps. Installed apps update from this repository's releases and
its `frontend-live` branch; there is no source code here.

## Antivirus warnings (Norton)

**Norton (and sometimes Windows SmartScreen or another antivirus) may stop the installer or the
app with "Suspicious file detected" or a similar message.** It isn't a virus being found. It's a
guess based on reputation:

- The installers aren't code-signed (a signing certificate is a paid, yearly identity check).
- Every update is a brand-new file that few people have run yet.

Reputation systems treat "unsigned and rarely seen" as suspicious by default. They score the
file, not what it does, so every new release starts again at zero. Norton labels this kind of
detection `WS.Reputation.1`.

### How to check a download yourself

You don't have to take this page's word for it. Each release comes with three ways to check it:

1. **Built in the open, by GitHub.** Every installer is built by this repository's own GitHub
   Actions workflows ([`.github/workflows`](.github/workflows)). Nobody's PC is involved, and
   every run's log is public under [Actions](../../actions).
2. **A signed record of where it came from.** Each build gets a build-provenance attestation that
   GitHub signs. It ties the file's exact contents to the workflow run, repository and commit
   that built it. Check it with the [GitHub CLI](https://cli.github.com/):

   ```
   gh attestation verify <the downloaded file> --repo AureliusGilchrist/seaserver
   ```

   If even one byte of the file was changed after the build, this check fails.
3. **Checksums.** Each release lists the SHA-256 of its files (also in `SHA256SUMS.txt`). Compare
   it with the file you downloaded:

   ```
   Get-FileHash .\<the downloaded file>
   ```

   When a VirusTotal key is set up, the release notes also link a scan of the same file by about
   70 antivirus engines.

What these prove: the file is exactly what this repository's public build produced, untouched
on the way to you. The source code itself is kept private, so they can't show you the code.
What they do show is where and how the file was made.

### If Norton blocked it

1. Open Norton, then **Security → History**, and find the blocked file.
2. Choose **Restore & exclude this file** (or **Options → Restore**).
3. To stop the warnings for good, exclude the install folder (for example
   `C:\Program Files\Deus Ex Aeternae Client`) under **Settings → Antivirus → Scans and Risks →
   Items to Exclude from Scans**.
4. Optionally, help everyone by reporting the false positive at
   [submit.norton.com](https://submit.norton.com/).
