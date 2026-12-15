
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace Backend.Migrations
{
    public partial class AddTeamsAndPlayerTeamRelationship : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // 1. Create the Teams table.
            migrationBuilder.CreateTable(
                name: "Teams",
                columns: table => new
                {
                    Id = table.Column<int>(
                        type: "integer",
                        nullable: false)
                        .Annotation(
                            "Npgsql:ValueGenerationStrategy",
                            NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),

                    Name = table.Column<string>(
                        type: "text",
                        nullable: false),

                    Country = table.Column<string>(
                        type: "text",
                        nullable: false),

                    LogoUrl = table.Column<string>(
                        type: "text",
                        nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Teams", x => x.Id);
                });

            // 2. Add TeamId temporarily as nullable.
            migrationBuilder.AddColumn<int>(
                name: "TeamId",
                table: "Players",
                type: "integer",
                nullable: true);

            // 3. Insert teams using generated IDs.
            migrationBuilder.Sql("""
                INSERT INTO "Teams" ("Name", "Country", "LogoUrl")
                VALUES
                    ('Arsenal', 'England', NULL),
                    ('Liverpool', 'England', NULL);
                """);

            // 4. Connect existing players to their teams.
            migrationBuilder.Sql("""
                UPDATE "Players" AS p
                SET "TeamId" = t."Id"
                FROM "Teams" AS t
                WHERE p."Team" = t."Name";
                """);

            // 5. Make sure every player received a TeamId.
            migrationBuilder.Sql("""
                DO $$
                BEGIN
                    IF EXISTS (
                        SELECT 1
                        FROM "Players"
                        WHERE "TeamId" IS NULL
                    ) THEN
                        RAISE EXCEPTION
                            'Some players could not be assigned to a team.';
                    END IF;
                END $$;
                """);

            // 6. TeamId is now safe to make required.
            migrationBuilder.AlterColumn<int>(
                name: "TeamId",
                table: "Players",
                type: "integer",
                nullable: false,
                oldClrType: typeof(int),
                oldType: "integer",
                oldNullable: true);

            // 7. Add indexes.
            migrationBuilder.CreateIndex(
                name: "IX_Players_TeamId",
                table: "Players",
                column: "TeamId");

            migrationBuilder.CreateIndex(
                name: "IX_Teams_Name",
                table: "Teams",
                column: "Name",
                unique: true);

            // 8. Add the foreign key.
            migrationBuilder.AddForeignKey(
                name: "FK_Players_Teams_TeamId",
                table: "Players",
                column: "TeamId",
                principalTable: "Teams",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            // 9. Only now remove the old string column.
            migrationBuilder.DropColumn(
                name: "Team",
                table: "Players");
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Restore the old Team string column.
            migrationBuilder.AddColumn<string>(
                name: "Team",
                table: "Players",
                type: "text",
                nullable: true);

            // Restore team names from the relationship.
            migrationBuilder.Sql("""
                UPDATE "Players" AS p
                SET "Team" = t."Name"
                FROM "Teams" AS t
                WHERE p."TeamId" = t."Id";
                """);

            migrationBuilder.AlterColumn<string>(
                name: "Team",
                table: "Players",
                type: "text",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "text",
                oldNullable: true);

            migrationBuilder.DropForeignKey(
                name: "FK_Players_Teams_TeamId",
                table: "Players");

            migrationBuilder.DropIndex(
                name: "IX_Players_TeamId",
                table: "Players");

            migrationBuilder.DropIndex(
                name: "IX_Teams_Name",
                table: "Teams");

            migrationBuilder.DropColumn(
                name: "TeamId",
                table: "Players");

            migrationBuilder.DropTable(
                name: "Teams");
        }
    }
}
