# Migrating from 2.x to 3.x

Breaking changes:
- updating **Symfony** from **5.x** to **7.4**

## Caution

::: danger As always

Make a backup of the `database`, `storages`, and `configuration files` - **You have been warned**.

If You are going to use built-in commands, I **strongly** advice to double-check the exported file,
or even additionally making the backup manually.

**Backup commands:**
::: tabs
== Database and Storage
```sh
bin/console cron:make-backup --help
```
== Configs
```sh
bin/console cron:make-config-backup --help
```
:::

## Backend

Just rebuild your containers with this command:

```
docker compose -f <dockerfile> up -d --force-recreate --build
```

Updated vendor packages, etc. will be pulled on project reboot.

## Frontend

Nothing todo here.
