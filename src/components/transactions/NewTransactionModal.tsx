import { Plus } from "lucide-react"
import { Button } from "../ui/button"
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog"
import { Field, FieldGroup } from "../ui/field"
import { Label } from "../ui/label"
import { Input } from "../ui/input"


export default function NewTransactionModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="lg" variant="secondary">
            <Plus className="size-5" />
            <span>
              New Transaction
            </span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>BALANCE TOP UP</DialogTitle>
          <DialogDescription>
            Add funds to your account securely. Enter an amount to top-up
            your balance and complete the transaction.
          </DialogDescription>
          <form>
            <FieldGroup>
              <Field>
                <Label htmlFor="title">Title</Label>
                <Input id="title" name="title" />
              </Field>
              <Field>
                <Label htmlFor="amount">Amount</Label>
                <Input id="amount" type="number" name="amount" defaultValue="0" />
              </Field>
              <Field>
                <Label htmlFor="description">Description</Label>
                <textarea id="description" name="description" className="border border-border rounded-lg max-h-28 resize-none p-2" />
              </Field>

              <Field orientation="horizontal">
                <Button type="submit" variant="secondary">Submit</Button>
                <Button variant="outline" type="reset">
                  Cancel
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}