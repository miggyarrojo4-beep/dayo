import React, { useState, useEffect } from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, MoreHorizontal, UserPlus, Filter, Trash2, Shield, User } from 'lucide-react';
import { api } from '@/lib/api';

export const UserManagement = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await api.admin.users.list();
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      await api.admin.users.delete(id);
      loadUsers();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Users</h2>
          <p className="text-sm text-neutral-500">Manage account access and roles.</p>
        </div>
        <Button className="bg-neutral-900 text-white font-bold rounded-xl h-12 px-6">
          <UserPlus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <Input 
            placeholder="Search by name or email..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-11 h-12 bg-white border-neutral-200 rounded-xl focus:ring-neutral-900"
          />
        </div>
        <div className="flex gap-2">
          <select 
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="h-12 px-4 bg-white border border-neutral-200 rounded-xl text-sm font-bold focus:ring-neutral-900 outline-none"
          >
            <option value="all">All Roles</option>
            <option value="admin">Admin</option>
            <option value="staff">Staff</option>
            <option value="user">User</option>
          </select>
          <Button variant="outline" className="h-12 px-4 rounded-xl">
            <Filter className="w-4 h-4 mr-2" />
            More
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-[24px] border border-neutral-100 overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-neutral-50/50">
            <TableRow className="border-neutral-100 hover:bg-transparent">
              <TableHead className="w-[300px] py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">User</TableHead>
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">Role</TableHead>
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">Status</TableHead>
              <TableHead className="py-6 px-6 font-black uppercase text-[10px] tracking-widest text-neutral-400">Joined</TableHead>
              <TableHead className="py-6 px-6 text-right font-black uppercase text-[10px] tracking-widest text-neutral-400">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} className="h-32 text-center text-neutral-400 font-medium">Loading users...</TableCell>
              </TableRow>
            ) : filteredUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-32 text-center text-neutral-400 font-medium">No users found.</TableCell>
              </TableRow>
            ) : filteredUsers.map((user) => (
              <TableRow key={user.id} className="border-neutral-50 group hover:bg-neutral-50/50 transition-colors">
                <TableCell className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10 border border-neutral-100 shadow-sm">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`} />
                      <AvatarFallback>{user.name?.[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-bold text-neutral-900">{user.name}</span>
                      <span className="text-xs text-neutral-500">{user.email}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    {user.role === 'admin' ? <Shield className="w-4 h-4 text-neutral-400" /> : <User className="w-4 h-4 text-neutral-400" />}
                    <span className="text-sm font-bold capitalize">{user.role}</span>
                  </div>
                </TableCell>
                <TableCell className="py-4 px-6">
                  <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-none font-black text-[10px] uppercase tracking-widest px-2.5 py-1">
                    Active
                  </Badge>
                </TableCell>
                <TableCell className="py-4 px-6 text-sm text-neutral-500 font-medium">
                  {user.createdAt ? new Date(user.createdAt._seconds * 1000).toLocaleDateString() : 'N/A'}
                </TableCell>
                <TableCell className="py-4 px-6 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-neutral-100 rounded-lg transition-colors">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48 p-2 rounded-xl border-neutral-100 shadow-xl">
                      <DropdownMenuItem className="rounded-lg font-bold text-sm cursor-pointer py-2.5">Edit Details</DropdownMenuItem>
                      <DropdownMenuItem className="rounded-lg font-bold text-sm cursor-pointer py-2.5">Manage Roles</DropdownMenuItem>
                      <Separator className="my-1" />
                      <DropdownMenuItem 
                        onClick={() => handleDelete(user.id)}
                        className="rounded-lg font-bold text-sm cursor-pointer py-2.5 text-red-600 focus:text-red-600 focus:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete User
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
